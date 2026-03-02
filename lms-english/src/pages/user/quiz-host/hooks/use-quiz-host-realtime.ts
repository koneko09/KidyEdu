import { useEffect } from 'react';
import { message } from 'antd';

import { realtimeQuizService } from '@/api/service/realtime-quiz';

export function useQuizHostRealtime({ sessionId, setQuestion, setLeaderboard }: any) {
  useEffect(() => {
    if (!sessionId) {
      return;
    }

    const connection = realtimeQuizService.createHubConnection();

    connection.on('QuestionStarted', (payload: any) => {
      setQuestion(payload.question);
    });

    connection.on('LeaderboardUpdated', (payload: any[]) => {
      setLeaderboard(payload);
    });

    connection
      .start()
      .then(async () => {
        await connection.invoke('JoinSessionGroup', sessionId);
      })
      .catch(() => {
        message.error('Không thể kết nối realtime.');
      });

    return () => {
      connection.stop();
    };
  }, [sessionId, setLeaderboard, setQuestion]);
}
