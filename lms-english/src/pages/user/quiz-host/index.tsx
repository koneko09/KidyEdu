import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { message } from 'antd';
import { QuizSessionStatus } from '@/lib/enums/status';
import { QuizSessionMode } from '@/lib/enums/quiz';
import { useQuizHost } from './hooks/use-quiz-host';
import { QuizHostHeader } from './components/quiz-host-header';
import { QuizHostCreateSessionForm } from './components/quiz-host-create-session-form';
import { KahootLobby } from './components/kahoot-lobby';
import { KahootQuestionHost } from './components/kahoot-question-host';
import { KahootAnswerStats } from './components/kahoot-answer-stats';
import { KahootLeaderboardScreen } from './components/kahoot-leaderboard-screen';
import { ENDPOINTS } from '@/api/endpoint';
import { commonService } from '@/api/service';
import { realtimeQuizService, type RealtimeQuestionStatsView } from '@/api/service/realtime-quiz';
import { useAuthStore } from '@/lib/store/auth';

type GamePhase = 'setup' | 'lobby' | 'question' | 'answer-stats' | 'leaderboard' | 'final';

export const UserQuizHostPage = () => {
  const currentUser = useAuthStore((s) => s.currentUser);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const preloadSessionId = searchParams.get('sessionId');

  const {
    form,
    session,
    question,
    leaderboard,
    loading,
    startMode,
    participants,
    setSession,
    setStartMode,
    setQuestionAdvanceMode,
    setHostCanForceNext,
    createSession,
    startSession,
    nextQuestion,
    fetchCurrentQuestion,
  } = useQuizHost();

  const [phase, setPhase] = useState<GamePhase>('setup');
  const [preloaded, setPreloaded] = useState(false);
  const [openLobbyLoading, setOpenLobbyLoading] = useState(false);
  const isPractice = session?.mode === QuizSessionMode.PRACTICE;
  const [questionStats, setQuestionStats] = useState<RealtimeQuestionStatsView | null>(null);
  const [loadingStats, setLoadingStats] = useState(false);
  const [liveAnsweredCount, setLiveAnsweredCount] = useState(0);

  const hostUserId = session?.hostUserId ?? session?.HostUserId ?? currentUser?.id;
  const filteredLeaderboard = useMemo(() => {
    const raw = Array.isArray(leaderboard) ? leaderboard : [];
    if (!hostUserId) return raw;
    const hid = String(hostUserId).toLowerCase();
    return raw.filter((p: any) => String(p?.userId ?? p?.UserId ?? '').toLowerCase() !== hid);
  }, [leaderboard, hostUserId]);
  const filteredParticipants = useMemo(() => {
    const raw = Array.isArray(participants) ? participants : [];
    if (!hostUserId) return raw;
    const hid = String(hostUserId).toLowerCase();
    return raw.filter((p: any) => String(p?.userId ?? '').toLowerCase() !== hid);
  }, [participants, hostUserId]);

  useEffect(() => {
    if (!preloadSessionId || preloaded || session) return;

    const loadSession = async () => {
      try {
        const res = await commonService.getById(ENDPOINTS.API_QUIZ_SESSION, preloadSessionId);
        const data = res?.data?.data || res?.data;

        setSession({
          sessionId: data?.id ?? preloadSessionId,
          classId: data?.classId,
          hostUserId: data?.hostUserId ?? data?.HostUserId,
          status: data?.status ?? QuizSessionStatus.Scheduled,
          currentQuestionIndex: data?.currentQuestionIndex ?? -1,
          totalQuestions: data?.totalQuestions ?? 0,
          mode: data?.mode ?? QuizSessionMode.LIVE,
          allowLateJoin: data?.allowLateJoin ?? true,
        });

        const nextStatus = data?.status ?? QuizSessionStatus.Scheduled;
        if (nextStatus === QuizSessionStatus.Running) setPhase('question');
        else setPhase('lobby');
        setPreloaded(true);
      } catch {
        message.error('Không thể tải phiên quiz.');
      }
    };

    void loadSession();
  }, [preloadSessionId, preloaded, session, setSession]);

  const handleCreateSession = async () => {
    await createSession();
    setPhase('lobby');
  };

  const handleOpenLobby = async () => {
    if (!session?.sessionId) return;
    try {
      setOpenLobbyLoading(true);
      await realtimeQuizService.openLobbySession(session.sessionId);
      setSession((prev: any) => (prev ? { ...prev, status: QuizSessionStatus.Lobby } : prev));
      setPhase('lobby');
    } catch (err: any) {
      message.error(err?.response?.data?.message || 'Không thể mở phòng chờ.');
    } finally {
      setOpenLobbyLoading(false);
    }
  };

  const handleStart = async () => {
    try {
      await startSession();
      setPhase('question');
    } catch {
      // startSession already shows error message
    }
  };

  const handleTimeUp = () => {
    setPhase('answer-stats');
  };

  const handleShowLeaderboard = () => {
    setPhase('leaderboard');
  };

  const handleNextQuestion = async () => {
    try {
      await nextQuestion();
      setPhase('question');
    } catch {
      setPhase('final');
    }
  };

  const handleFinish = () => {
    const classId = session?.classId;
    if (classId) {
      navigate(`/user/classes/${classId}`, { replace: true });
    } else {
      navigate('/user/classes', { replace: true });
    }
  };

  if (session?.status === QuizSessionStatus.Ended && phase !== 'final' && phase !== 'setup') {
    setPhase('final');
  }

  // Khi phase=question nhưng chưa có question (vd: reload vào phiên đang chạy), tải câu hiện tại.
  useEffect(() => {
    if (phase !== 'question') return;
    if (question) return;
    if (!session?.sessionId || session?.status !== QuizSessionStatus.Running) return;
    void fetchCurrentQuestion(session.sessionId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, question, session?.sessionId, session?.status]);

  // Practice: tự chuyển về màn câu hỏi khi có câu mới, không cần host bấm "Tiếp tục/Câu tiếp theo".
  useEffect(() => {
    if (!isPractice) return;
    if (!question) return;
    if (phase === 'question') return;
    setPhase('question');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPractice, question?.questionId]);

  // Khi vào answer-stats, lấy thống kê thật theo từng đáp án (đúng Kahoot-style).
  useEffect(() => {
    if (phase !== 'answer-stats') return;
    if (!session?.sessionId) return;
    if (!question?.questionId) return;

    const run = async () => {
      try {
        setLoadingStats(true);
        setQuestionStats(null);
        const res = await realtimeQuizService.getQuestionStats(session.sessionId, String(question.questionId));
        const raw: any = res?.data;
        const view: any = raw?.data ?? raw?.Data ?? raw?.data ?? raw;

        setQuestionStats(view as RealtimeQuestionStatsView);
      } catch {
        setQuestionStats(null);
      } finally {
        setLoadingStats(false);
      }
    };

    void run();
  }, [phase, session?.sessionId, question?.questionId]);

  // During question phase, poll question-stats to get real answered count.
  useEffect(() => {
    if (phase !== 'question') return;
    if (!session?.sessionId) return;
    if (!question?.questionId) return;

    let alive = true;
    let timer: any;
    const run = async () => {
      try {
        const res = await realtimeQuizService.getQuestionStats(
          session.sessionId,
          String(question.questionId)
        );
        const raw: any = res?.data;
        const view: any = raw?.data ?? raw?.Data ?? raw;
        if (!alive) return;
        setLiveAnsweredCount(Number(view?.totalAnswered ?? 0));
      } catch {
        if (!alive) return;
        setLiveAnsweredCount(0);
      }
    };

    void run();
    timer = setInterval(() => {
      void run();
    }, 3000);

    return () => {
      alive = false;
      if (timer) clearInterval(timer);
    };
  }, [phase, session?.sessionId, question?.questionId]);

  // --- Kahoot fullscreen phases ---
  if (phase === 'lobby' && session) {
    const isLive = session?.mode === QuizSessionMode.LIVE;
    const startDisabled = isPractice ? true : isLive && session?.status !== QuizSessionStatus.Lobby;
    const showCreateLobby = isLive && session?.status === QuizSessionStatus.Scheduled;

    return (
      <KahootLobby
        sessionId={session.sessionId}
        participants={filteredParticipants}
        loading={loading || openLobbyLoading}
        onStart={handleStart}
        startDisabled={startDisabled}
        onCreateLobby={showCreateLobby ? handleOpenLobby : undefined}
        createLobbyDisabled={openLobbyLoading}
      />
    );
  }

  if (phase === 'question') {
    if (!question) {
      return (
        <div className="fixed inset-0 z-50 bg-gradient-to-br from-[#46178F] to-[#2D0A6B] flex items-center justify-center">
          <div className="text-center text-white space-y-4">
            <div className="w-16 h-16 border-4 border-white/30 border-t-white rounded-full animate-spin mx-auto" />
            <p className="text-xl font-bold">Đang tải câu hỏi...</p>
          </div>
        </div>
      );
    }
    return (
      <KahootQuestionHost
        question={question}
        questionNumber={Math.max(1, (question?.orderNumber ?? session?.currentQuestionIndex ?? 0) + 1)}
        totalQuestions={session?.totalQuestions ?? 0}
        leaderboard={filteredLeaderboard}
        answeredCount={liveAnsweredCount}
        onTimeUp={handleTimeUp}
      />
    );
  }

  if (phase === 'answer-stats' && question) {
    return (
      <KahootAnswerStats
        question={question}
        onContinue={handleShowLeaderboard}
        hideContinue={isPractice}
        stats={questionStats}
        loadingStats={loadingStats}
      />
    );
  }

  if (phase === 'leaderboard') {
    return (
      <KahootLeaderboardScreen
        leaderboard={filteredLeaderboard}
        onContinue={handleNextQuestion}
        hideContinue={isPractice}
      />
    );
  }

  if (phase === 'final') {
    return (
      <KahootLeaderboardScreen
        leaderboard={filteredLeaderboard}
        onContinue={handleFinish}
        isFinal
      />
    );
  }

  // --- Setup phase (create new session form) ---
  return (
    <div className="space-y-6">
      <QuizHostHeader />
      <QuizHostCreateSessionForm
        form={form}
        startMode={startMode}
        loading={loading}
        createSession={handleCreateSession}
        setStartMode={setStartMode}
        setQuestionAdvanceMode={setQuestionAdvanceMode}
        setHostCanForceNext={setHostCanForceNext}
      />
    </div>
  );
};
