import { useMemo, useState } from 'react';
import { Form } from 'antd';

import { QuizSessionStartMode } from '@/lib/enums/quiz';
import { useQuizHostRealtime } from './use-quiz-host-realtime';
import { useQuizHostActions } from './use-quiz-host-actions';

export function useQuizHost() {
  const [form] = Form.useForm();
  const [session, setSession] = useState<any>(null);
  const [question, setQuestion] = useState<any>(null);
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [participants, setParticipants] = useState<{ userId: string; fullName?: string }[]>([]);
  const [loading, setLoading] = useState(false);
  const [startMode, setStartMode] = useState(QuizSessionStartMode.MANUAL);
  const [questionAdvanceMode, setQuestionAdvanceMode] = useState(0);
  const [autoAdvancePaused, setAutoAdvancePaused] = useState(false);
  const [hostCanForceNext, setHostCanForceNext] = useState(true);

  const leaderboardColumns = useMemo(
    () => [
      { title: 'Hạng', dataIndex: 'rank', width: 80 },
      {
        title: 'Người chơi',
        dataIndex: 'fullName',
        render: (value: any) => value || 'Ẩn danh',
      },
      { title: 'Điểm', dataIndex: 'score' },
      { title: 'Đúng', dataIndex: 'correctCount' },
      { title: 'Streak', dataIndex: 'streak' },
    ],
    []
  );

  useQuizHostRealtime({
    sessionId: session?.sessionId,
    setSession,
    setQuestion,
    setLeaderboard,
    setParticipants,
  });

  const { createSession, startSession, nextQuestion, updateAdvanceControl, fetchCurrentQuestion } = useQuizHostActions({
    form,
    session,
    setSession,
    setQuestion,
    setLeaderboard,
    setLoading,
    setStartMode,
    setQuestionAdvanceMode,
    setAutoAdvancePaused,
    setHostCanForceNext,
  });

  return {
    form,
    session,
    question,
    leaderboard,
    participants,
    loading,
    startMode,
    questionAdvanceMode,
    autoAdvancePaused,
    hostCanForceNext,
    leaderboardColumns,
    setSession,
    setStartMode,
    setQuestionAdvanceMode,
    setHostCanForceNext,
    createSession,
    startSession,
    nextQuestion,
    updateAdvanceControl,
    fetchCurrentQuestion,
  };
}
