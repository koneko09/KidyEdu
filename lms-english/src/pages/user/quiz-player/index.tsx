import { useEffect, useRef, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { QuizSessionStatus } from '@/lib/enums/status';
import { buildHubUrl, signalRHub } from '@/api/service/hub';
import { HUB_ENDPOINTS } from '@/api/endpoint';
import {
  realtimeQuizService,
  type RealtimeQuestionView,
  type MyQuizResultsView,
} from '@/api/service/realtime-quiz';
import { commonService } from '@/api/service';
import { ENDPOINTS } from '@/api/endpoint';
import { KahootPlayerWaiting } from './components/kahoot-player-waiting';
import { KahootPlayerAnswer } from './components/kahoot-player-answer';
import { KahootPlayerResult } from './components/kahoot-player-result';
import { KahootPlayerMyResults } from './components/kahoot-player-my-results';
import { useAuthStore } from '@/lib/store/auth';
import { QuizSessionMode } from '@/lib/enums/quiz';

const ASSIGNMENT_MARKER = '[ASSIGNMENT]';

type PlayerPhase = 'joining' | 'waiting' | 'answering' | 'submitted' | 'result' | 'final';

export const UserQuizPlayerPage = () => {
  const currentUser = useAuthStore((state) => state.currentUser);
  const { sessionId } = useParams<{ sessionId: string }>();
  const navigate = useNavigate();

  const [phase, setPhase] = useState<PlayerPhase>('joining');
  const [question, setQuestion] = useState<RealtimeQuestionView | null>(null);
  const [myResults, setMyResults] = useState<MyQuizResultsView | null>(null);
  const [myResultsFetched, setMyResultsFetched] = useState(false);
  const [participants, setParticipants] = useState<{ userId: string; fullName?: string }[]>([]);
  const [loading, setLoading] = useState(false);
  const [joined, setJoined] = useState(false);
  const [totalQuestions, setTotalQuestions] = useState(0);
  const [currentOrder, setCurrentOrder] = useState(1);
  const [lastResult, setLastResult] = useState<{
    isCorrect: boolean;
    pointsAwarded: number;
    totalScore: number;
    correctAnswerContents?: string[];
  } | null>(null);
  const [myRank, setMyRank] = useState(0);
  const [rankTotalPlayers, setRankTotalPlayers] = useState(1);
  const [sessionMode, setSessionMode] = useState<number | null>(null);
  const [sessionDescription, setSessionDescription] = useState<string>('');
  const [assignedAt, setAssignedAt] = useState<string | null>(null);
  const phaseRef = useRef<PlayerPhase>('joining');
  phaseRef.current = phase;

  const isSelfPacedAssignment =
    sessionMode === QuizSessionMode.PRACTICE ||
    (String(sessionDescription || '').includes(ASSIGNMENT_MARKER) && !!assignedAt);

  // SignalR + Auto-join: kết nối SignalR và join group TRƯỚC khi gọi join API để nhận ParticipantJoined
  useEffect(() => {
    if (!sessionId) return;

    const connection = signalRHub.createConnection(buildHubUrl(HUB_ENDPOINTS.QUIZ_SESSION));

    connection.on('QuestionStarted', async (payload: { question: RealtimeQuestionView }) => {
      let q = payload.question;
      if (!q?.answers || q.answers.length === 0) {
        try {
          const fresh = await realtimeQuizService.getCurrentQuestion(sessionId);
          const freshRaw: any = fresh;
          const freshView = freshRaw?.data?.data ?? freshRaw?.data;
          if (freshView?.answers) q = freshView;
        } catch { /* fallback */ }
      }
      setQuestion(q);
      const nextOrder = Number(q.orderNumber ?? 1);
      setCurrentOrder(Number.isFinite(nextOrder) && nextOrder > 0 ? nextOrder : 1);
      setLastResult(null);
      setPhase('answering');
    });

    connection.on('ParticipantJoined', (payload: { userId: string; fullName?: string }) => {
      const id = String(payload?.userId ?? '');
      if (!id) return;
      setParticipants((prev) =>
        prev.some((p) => String(p.userId) === id) ? prev : [...prev, { userId: id, fullName: payload?.fullName }]
      );
    });

    connection.on('SessionEnded', () => setPhase('final'));

    connection.on('SessionStatusChanged', (payload: { sessionId: string; status: number }) => {
      if (payload.sessionId === sessionId && payload.status === QuizSessionStatus.Ended) {
        setPhase('final');
      }
    });

    const run = async () => {
      try {
        setLoading(true);
        await connection.start();
        await connection.invoke('JoinSessionGroup', sessionId);

        await realtimeQuizService.joinSession(sessionId).catch(() => {});
        setJoined(true);

        // Thêm bản thân vào danh sách nếu chưa có (phòng trường hợp miss ParticipantJoined)
        const myId = String(currentUser?.id ?? '');
        if (myId) {
          setParticipants((prev) =>
            prev.some((p) => String(p.userId) === myId)
              ? prev
              : [
                  ...prev,
                  {
                    userId: myId,
                    fullName: [currentUser?.firstName, currentUser?.lastName].filter(Boolean).join(' ') || currentUser?.userName,
                  },
                ]
          );
        }

        const sessionRes = await commonService.getById(ENDPOINTS.API_QUIZ_SESSION, sessionId).catch(() => null);
        const sessionData: any = sessionRes?.data?.data ?? sessionRes?.data;
        if (sessionData?.totalQuestions != null) {
          setTotalQuestions(Number(sessionData.totalQuestions) || 0);
        }
        if (sessionData?.mode != null) setSessionMode(Number(sessionData.mode));
        if (sessionData?.description != null) setSessionDescription(String(sessionData.description));
        if (sessionData?.assignedAt != null && sessionData?.assignedAt !== '')
          setAssignedAt(String(sessionData.assignedAt));
        else setAssignedAt(null);

        const questionRes = await realtimeQuizService.getCurrentQuestion(sessionId).catch(() => null);
        const raw: any = questionRes;
        const view = raw?.data?.data ?? raw?.data ?? null;

        if (view?.answers) {
          setQuestion(view);
          const nextOrder = Number(view.orderNumber ?? 1);
          setCurrentOrder(Number.isFinite(nextOrder) && nextOrder > 0 ? nextOrder : 1);
          setPhase('answering');
        } else {
          setPhase('waiting');
        }
      } catch {
        setPhase('waiting');
      } finally {
        setLoading(false);
      }
    };

    void run();

    return () => {
      void connection.invoke('LeaveSessionGroup', sessionId).catch(() => {});
      void connection.stop();
    };
  }, [sessionId]);

  // Poll participant count khi đang chờ (bổ sung nếu SignalR miss event hoặc học sinh join sau)
  useEffect(() => {
    if (phase !== 'waiting' || !sessionId) return;

    const poll = async () => {
      try {
        const res = await realtimeQuizService.getLeaderboard(sessionId);
        const raw: any = res?.data;
        const list: any[] = Array.isArray(raw?.data) ? raw.data : Array.isArray(raw) ? raw : [];
        if (list.length > 0) {
          const fromApi = list.map((x: any) => ({
            userId: String(x?.userId ?? x?.UserId ?? ''),
            fullName: x?.fullName ?? x?.FullName,
          })).filter((p) => p.userId);
          setParticipants(fromApi);
        }
      } catch {
        /* Leaderboard có thể 403 với học sinh – bỏ qua */
      }
    };

    poll();
    const t = setInterval(poll, 3000);
    return () => clearInterval(t);
  }, [phase, sessionId]);

  // Bài tập Practice / [ASSIGNMENT]: join đã auto-start ở backend — poll câu hỏi nếu SignalR chậm
  useEffect(() => {
    if (phase !== 'waiting' || !sessionId) return;
    if (!isSelfPacedAssignment) return;

    const pollQuestion = async () => {
      try {
        const questionRes = await realtimeQuizService.getCurrentQuestion(sessionId);
        const raw: any = questionRes;
        const view = raw?.data?.data ?? raw?.data ?? null;
        if (view?.answers?.length) {
          setQuestion(view);
          const nextOrder = Number(view.orderNumber ?? 1);
          setCurrentOrder(Number.isFinite(nextOrder) && nextOrder > 0 ? nextOrder : 1);
          setLastResult(null);
          setPhase('answering');
        }
      } catch {
        /* ignore */
      }
    };

    void pollQuestion();
    const t = setInterval(pollQuestion, 2000);
    return () => clearInterval(t);
  }, [phase, sessionId, isSelfPacedAssignment]);

  const handleSubmitChoice = async (answerId: string) => {
    if (!sessionId) return;
    try {
      setLoading(true);
      const res = await realtimeQuizService.submitAnswer(sessionId, { selectedAnswerId: answerId });
      const result = res?.data?.data ?? res?.data;
      if (result) {
        const correctAnswerContents = Array.isArray(result?.correctAnswerContents)
          ? result.correctAnswerContents
          : Array.isArray(result?.CorrectAnswerContents)
            ? result.CorrectAnswerContents
            : [];

        setLastResult({
          isCorrect: result.isCorrect ?? false,
          pointsAwarded: result.pointsAwarded ?? 0,
          totalScore: result.totalScore ?? 0,
          correctAnswerContents,
        });

        const directRank = Number(result?.rank ?? result?.Rank ?? result?.currentRank ?? result?.myRank);
        if (Number.isFinite(directRank) && directRank >= 1) {
          setMyRank(directRank);
        } else {
          // Fallback: lấy rank động từ leaderboard hiện tại.
          try {
            const lbRes = await realtimeQuizService.getLeaderboard(sessionId);
            const raw: any = lbRes?.data;
            const list: any[] = Array.isArray(raw?.data) ? raw.data : Array.isArray(raw) ? raw : [];
            const total = list.length || 1;
            setRankTotalPlayers(total);

            const myUserId = String(currentUser?.id || '');
            const byUser = myUserId
              ? list.find((x: any) => String(x?.userId || x?.UserId || '') === myUserId)
              : null;
            if (byUser) {
              const r = Number(byUser?.rank ?? byUser?.Rank ?? 0);
              setMyRank(Math.max(1, Number.isFinite(r) ? r : 1));
            } else {
              const totalScore = Number(result?.totalScore ?? 0);
              const idx = list.findIndex((x: any) => Number(x?.score ?? x?.Score ?? -1) === totalScore);
              setMyRank(idx >= 0 ? idx + 1 : 1);
            }
          } catch {
            setMyRank(1);
          }
        }
        setPhase('result');
      } else {
        setPhase('submitted');
      }
    } catch {
      setPhase('submitted');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitText = async (text: string) => {
    if (!sessionId) return;
    try {
      setLoading(true);
      const res = await realtimeQuizService.submitAnswer(sessionId, { answerContent: text });
      const result = res?.data?.data ?? res?.data;
      if (result) {
        const correctAnswerContents = Array.isArray(result?.correctAnswerContents)
          ? result.correctAnswerContents
          : Array.isArray(result?.CorrectAnswerContents)
            ? result.CorrectAnswerContents
            : [];

        setLastResult({
          isCorrect: result.isCorrect ?? false,
          pointsAwarded: result.pointsAwarded ?? 0,
          totalScore: result.totalScore ?? 0,
          correctAnswerContents,
        });

        const directRank = Number(result?.rank ?? result?.Rank ?? result?.currentRank ?? result?.myRank);
        if (Number.isFinite(directRank) && directRank >= 1) {
          setMyRank(directRank);
        } else {
          try {
            const lbRes = await realtimeQuizService.getLeaderboard(sessionId);
            const raw: any = lbRes?.data;
            const list: any[] = Array.isArray(raw?.data) ? raw.data : Array.isArray(raw) ? raw : [];
            const total = list.length || 1;
            setRankTotalPlayers(total);

            const myUserId = String(currentUser?.id || '');
            const byUser = myUserId
              ? list.find((x: any) => String(x?.userId || x?.UserId || '') === myUserId)
              : null;
            if (byUser) {
              const r = Number(byUser?.rank ?? byUser?.Rank ?? 0);
              setMyRank(Math.max(1, Number.isFinite(r) ? r : 1));
            } else {
              const totalScore = Number(result?.totalScore ?? 0);
              const idx = list.findIndex((x: any) => Number(x?.score ?? x?.Score ?? -1) === totalScore);
              setMyRank(idx >= 0 ? idx + 1 : 1);
            }
          } catch {
            setMyRank(1);
          }
        }
        setPhase('result');
      } else {
        setPhase('submitted');
      }
    } catch {
      setPhase('submitted');
    } finally {
      setLoading(false);
    }
  };

  const handleFinish = () => {
    navigate(-1);
  };

  useEffect(() => {
    if (phase !== 'final') return;
    if (!sessionId) return;
    if (myResultsFetched) return;

    const fetchMyResults = async () => {
      // Practice -> ended -> gọi /my-results có thể có độ trễ cập nhật trạng thái ở backend.
      // Retry lâu hơn để tránh fallback sang leaderboard khi dữ liệu chưa sẵn sàng.
      const maxAttempts = 12;
      const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

      for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
          const res = await realtimeQuizService.getMyQuizResults(sessionId);
          const raw: any = res?.data;
          // ResponseModel<T> thường là: { isSuccess, message, data: T }
          // Nhưng đôi khi backend/serializer có thể tạo nesting/keys khác -> bóc nhiều tầng để chắc chắn.
          const level1: any = raw?.data ?? raw?.Data ?? raw;
          const view: any = level1?.data ?? level1?.Data ?? level1;

          // Backend có thể trả camelCase hoặc PascalCase.
          const totalQuestionsRaw = view?.totalQuestions ?? view?.TotalQuestions ?? level1?.totalQuestions ?? level1?.TotalQuestions;
          const correctCountRaw = view?.correctCount ?? view?.CorrectCount ?? level1?.correctCount ?? level1?.CorrectCount;

          const totalQuestions = Number(totalQuestionsRaw);
          const correctCount = Number(correctCountRaw);

          const wrongQuestionsRaw =
            view?.wrongQuestions ??
            view?.WrongQuestions ??
            level1?.wrongQuestions ??
            level1?.WrongQuestions ??
            [];

          const wrongQuestions = Array.isArray(wrongQuestionsRaw)
            ? wrongQuestionsRaw.map((w: any) => ({
                orderNumber: Number(w?.orderNumber ?? w?.OrderNumber ?? 0),
                questionContent: String(w?.questionContent ?? w?.QuestionContent ?? ''),
                correctAnswerContents: Array.isArray(w?.correctAnswerContents)
                  ? w.correctAnswerContents
                  : Array.isArray(w?.CorrectAnswerContents)
                    ? w.CorrectAnswerContents
                    : [],
                myAnswerContents: Array.isArray(w?.myAnswerContents)
                  ? w.myAnswerContents
                  : Array.isArray(w?.MyAnswerContents)
                    ? w.MyAnswerContents
                    : [],
              }))
            : [];

          // Chỉ set khi có đủ tổng câu & số câu đúng (cho màn X/Y câu đúng).
          const hasTotal = totalQuestionsRaw !== undefined && totalQuestionsRaw !== null && !Number.isNaN(totalQuestions);
          const hasCorrect = correctCountRaw !== undefined && correctCountRaw !== null && !Number.isNaN(correctCount);

          if (hasTotal && hasCorrect) {
            setMyResults({
              totalQuestions,
              correctCount,
              wrongQuestions,
            } as MyQuizResultsView);
            setMyResultsFetched(true);
            return;
          }
        } catch {
          // ignore; retry
        }

        if (attempt < maxAttempts) await sleep(1000);
      }

      // Nếu fail sau nhiều lần, vẫn đánh dấu fetched để tránh loop vô hạn.
      setMyResults(null);
      setMyResultsFetched(true);
    };

    void fetchMyResults();
  }, [phase, sessionId, myResultsFetched]);

  if (!sessionId) {
    return (
      <div className="fixed inset-0 z-50 bg-gradient-to-br from-[#46178F] to-[#2D0A6B] flex items-center justify-center">
        <div className="text-center text-white space-y-4">
          <h1 className="text-3xl font-black">Không tìm thấy phiên quiz</h1>
          <button onClick={() => navigate(-1)} className="bg-white text-[#46178F] font-bold px-8 py-3 rounded-xl">
            Quay lại
          </button>
        </div>
      </div>
    );
  }

  if (phase === 'joining') {
    return (
      <div className="fixed inset-0 z-50 bg-gradient-to-br from-[#46178F] to-[#2D0A6B] flex items-center justify-center">
        <div className="text-center text-white space-y-4">
          <div className="w-16 h-16 border-4 border-white/30 border-t-white rounded-full animate-spin mx-auto" />
          <p className="text-xl font-bold">Đang tham gia phòng...</p>
        </div>
      </div>
    );
  }

  if (phase === 'waiting') {
    return <KahootPlayerWaiting sessionId={sessionId} participants={participants} participantCount={participants.length} />;
  }

  if (phase === 'answering' && question) {
    return (
      <KahootPlayerAnswer
        question={question}
        questionNumber={currentOrder}
        totalQuestions={Math.max(totalQuestions, currentOrder)}
        loading={loading}
        onSubmit={handleSubmitChoice}
        onSubmitText={handleSubmitText}
      />
    );
  }

  if (phase === 'submitted') {
    return (
      <div className="fixed inset-0 z-50 bg-[#333] flex flex-col items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-24 h-24 rounded-full bg-white/10 flex items-center justify-center mx-auto">
            <span className="text-5xl text-white">✓</span>
          </div>
          <h2 className="text-3xl font-black text-white">Đã gửi!</h2>
          <p className="text-white/60">Chờ câu hỏi tiếp theo...</p>
          <div className="flex justify-center gap-2 mt-4">
            {['#E21B3C', '#1368CE', '#D89E00', '#26890C'].map((c, i) => (
              <div key={c} className="w-3 h-3 rounded-full animate-bounce" style={{ backgroundColor: c, animationDelay: `${i * 0.15}s` }} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (phase === 'result' && lastResult) {
    return (
      <KahootPlayerResult
        isCorrect={lastResult.isCorrect}
        pointsAwarded={lastResult.pointsAwarded}
        streak={0}
        rank={myRank}
        totalPlayers={Math.max(rankTotalPlayers, participants.length || 1)}
        correctAnswerContents={lastResult.correctAnswerContents ?? []}
      />
    );
  }

  if (phase === 'final') {
    return (
      <KahootPlayerMyResults
        results={
          myResults ?? {
            totalQuestions: totalQuestions || Math.max(currentOrder, 0),
            correctCount: 0,
            wrongQuestions: [],
          }
        }
        onContinue={handleFinish}
      />
    );
  }

  return null;
};
