import { message } from 'antd';
import dayjs from 'dayjs';

import { realtimeQuizService } from '@/api/service/realtime-quiz';
import { QuizSessionStartMode } from '@/lib/enums/quiz';

export function useQuizHostActions({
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
}: any) {
  const refreshLeaderboard = async (sessionId: string) => {
    const result = await realtimeQuizService.getLeaderboard(sessionId);
    setLeaderboard(result.data);
  };

  const createSession = async () => {
    const values = await form.validateFields();
    const classId = values.classId?.trim();
    const questionIds = (values.questionIds ?? '')
      .split(',')
      .map((s: string) => s.trim())
      .filter(Boolean);

    try {
      setLoading(true);
      const result = await realtimeQuizService.createSession({
        classId,
        questionIds,
        allowLateJoin: values.allowLateJoin,
        mode: values.mode,
        startMode: values.startMode,
        scheduledStartAt:
          values.startMode === QuizSessionStartMode.AUTO && values.scheduledStartAt
            ? dayjs(values.scheduledStartAt).toISOString()
            : undefined,
        lobbyOpenAt:
          values.startMode === QuizSessionStartMode.AUTO && values.lobbyOpenAt
            ? dayjs(values.lobbyOpenAt).toISOString()
            : undefined,
        joinCloseAt:
          values.startMode === QuizSessionStartMode.AUTO && values.joinCloseAt
            ? dayjs(values.joinCloseAt).toISOString()
            : undefined,
        questionAdvanceMode: values.questionAdvanceMode,
        hostCanForceNext: values.hostCanForceNext,
      });

      setSession(result.data);
      setStartMode(result.data.startMode ?? values.startMode);
      setQuestionAdvanceMode(result.data.questionAdvanceMode ?? values.questionAdvanceMode);
      setAutoAdvancePaused(result.data.isAutoAdvancePaused ?? false);
      setHostCanForceNext(result.data.hostCanForceNext ?? values.hostCanForceNext);
      setQuestion(null);
      setLeaderboard([]);
      message.success('Tạo phòng thành công.');
      await refreshLeaderboard(result.data.sessionId);
    } catch {
      message.error('Tạo phòng thất bại.');
    } finally {
      setLoading(false);
    }
  };

  const startSession = async () => {
    if (!session?.sessionId) {
      return;
    }

    try {
      setLoading(true);
      await realtimeQuizService.startSession(session.sessionId);
      const currentQuestion = await realtimeQuizService.getCurrentQuestion(session.sessionId);
      setQuestion(currentQuestion.data);
      await refreshLeaderboard(session.sessionId);
      message.success('Đã bắt đầu phiên quiz.');
    } catch {
      message.error('Không thể bắt đầu phiên quiz.');
    } finally {
      setLoading(false);
    }
  };

  const nextQuestion = async () => {
    if (!session?.sessionId) {
      return;
    }

    try {
      setLoading(true);
      await realtimeQuizService.nextQuestion(session.sessionId);
      const currentQuestion = await realtimeQuizService.getCurrentQuestion(session.sessionId);
      setQuestion(currentQuestion.data);
      await refreshLeaderboard(session.sessionId);
    } catch {
      message.info('Phiên quiz có thể đã kết thúc.');
    } finally {
      setLoading(false);
    }
  };

  const updateAdvanceControl = async (
    nextMode: number,
    nextHostCanForceNext: boolean,
    nextAutoPaused: boolean
  ) => {
    if (!session?.sessionId) {
      return;
    }

    try {
      setLoading(true);
      const result = await realtimeQuizService.updateAdvanceControl(session.sessionId, {
        questionAdvanceMode: nextMode,
        hostCanForceNext: nextHostCanForceNext,
        isAutoAdvancePaused: nextAutoPaused,
      });
      setSession(result.data);
      setQuestionAdvanceMode(result.data.questionAdvanceMode ?? nextMode);
      setHostCanForceNext(result.data.hostCanForceNext ?? nextHostCanForceNext);
      setAutoAdvancePaused(result.data.isAutoAdvancePaused ?? nextAutoPaused);
      message.success('Đã cập nhật cơ chế chuyển câu.');
    } catch {
      message.error('Không thể cập nhật cơ chế chuyển câu.');
    } finally {
      setLoading(false);
    }
  };

  return {
    createSession,
    startSession,
    nextQuestion,
    updateAdvanceControl,
    refreshLeaderboard,
  };
}
