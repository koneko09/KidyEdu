import { useEffect, type Dispatch, type SetStateAction } from 'react';

import { buildHubUrl, signalRHub } from '@/api/service/hub';
import { HUB_ENDPOINTS } from '@/api/endpoint';
import { realtimeQuizService } from '@/api/service/realtime-quiz';

interface UseQuizHostRealtimeParams {
  sessionId: string | undefined;
  setSession: Dispatch<SetStateAction<any>>;
  setQuestion: Dispatch<SetStateAction<any>>;
  setLeaderboard: Dispatch<SetStateAction<any[]>>;
  setParticipants: Dispatch<SetStateAction<{ userId: string; fullName?: string }[]>>;
}

export function useQuizHostRealtime({
  sessionId,
  setSession,
  setQuestion,
  setLeaderboard,
  setParticipants,
}: UseQuizHostRealtimeParams) {
  useEffect(() => {
    if (!sessionId) return;

    const connection = signalRHub.createConnection(buildHubUrl(HUB_ENDPOINTS.QUIZ_SESSION));

    connection.on('QuestionStarted', async (payload: any) => {
      let q = payload?.question ?? payload;
      if (sessionId && (!q?.answers || q.answers.length === 0)) {
        try {
          const fresh = await realtimeQuizService.getCurrentQuestion(sessionId);
          const raw = fresh?.data?.data ?? fresh?.data;
          if (raw) q = raw;
        } catch { /* use payload as fallback */ }
      }
      setQuestion(q);
      if (q?.orderNumber != null) {
        setSession((prev: any) => (prev ? { ...prev, currentQuestionIndex: q.orderNumber } : prev));
      }
    });

    connection.on('LeaderboardUpdated', (payload: any[]) => {
      setLeaderboard(payload);
    });

    connection.on('ParticipantJoined', (payload: { userId: string; fullName?: string }) => {
      setParticipants((prev) =>
        prev.some((p) => p.userId === payload.userId) ? prev : [...prev, payload]
      );
    });

    connection.on('SessionStatusChanged', (payload: { sessionId: string; status: number }) => {
      if (payload.sessionId === sessionId) {
        setSession((prev: any) => (prev ? { ...prev, status: payload.status } : prev));
      }
    });

    connection.on('SessionEnded', () => {
      setSession((prev: any) => (prev ? { ...prev, status: 4 } : prev));
    });

    connection
      .start()
      .then(() => connection.invoke('JoinSessionGroup', sessionId))
      .catch(() => {});

    return () => {
      void connection.invoke('LeaveSessionGroup', sessionId).catch(() => {});
      void connection.stop();
    };
  }, [sessionId, setLeaderboard, setQuestion, setSession, setParticipants]);
}
