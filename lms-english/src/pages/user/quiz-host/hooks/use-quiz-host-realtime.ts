import { useEffect } from 'react';

import { buildHubUrl, signalRHub } from '@/api/service/hub';
import { HUB_ENDPOINTS } from '@/api/endpoint';

export function useQuizHostRealtime({ sessionId, setSession, setQuestion, setLeaderboard }: any) {
  useEffect(() => {
    if (!sessionId) return;

    const connection = signalRHub.createConnection(buildHubUrl(HUB_ENDPOINTS.QUIZ_SESSION));

    connection.on('QuestionStarted', (payload: any) => {
      setQuestion(payload.question);
    });

    connection.on('LeaderboardUpdated', (payload: any[]) => {
      setLeaderboard(payload);
    });

    connection.on('SessionStatusChanged', (payload: { sessionId: string; status: number }) => {
      if (payload.sessionId === sessionId) {
        setSession((prev: any) => (prev ? { ...prev, status: payload.status } : prev));
      }
    });

    connection
      .start()
      .then(() => connection.invoke('JoinSessionGroup', sessionId))
      .catch(() => {});

    return () => {
      void connection.invoke('LeaveSessionGroup', sessionId).catch(() => {});
      void connection.stop();
    };
  }, [sessionId, setLeaderboard, setQuestion, setSession]);
}
