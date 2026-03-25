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

      const sessionData = result.data?.data ?? result.data;
      const sessionWithClass = { ...sessionData, classId: sessionData?.classId ?? classId };
      setSession(sessionWithClass);
      setStartMode(sessionData?.startMode ?? values.startMode);
      setQuestionAdvanceMode(sessionData?.questionAdvanceMode ?? values.questionAdvanceMode);
      setAutoAdvancePaused(sessionData?.isAutoAdvancePaused ?? false);
      setHostCanForceNext(sessionData?.hostCanForceNext ?? values.hostCanForceNext);
      setQuestion(null);
      setLeaderboard([]);
      message.success('Tạo phòng thành công.');
      await refreshLeaderboard(sessionWithClass.sessionId ?? sessionData?.sessionId ?? sessionData?.id);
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
      const startRes = await realtimeQuizService.startSession(session.sessionId);
      const currentQuestion = await realtimeQuizService.getCurrentQuestion(session.sessionId);
      const questionData = currentQuestion?.data?.data ?? currentQuestion?.data;
      setQuestion(questionData);
      setSession((prev: any) => {
        if (!prev) return prev;
        const next = { ...prev, ...startRes?.data, status: 2 };
        if (questionData?.orderNumber != null) next.currentQuestionIndex = questionData.orderNumber;
        return next;
      });
      await refreshLeaderboard(session.sessionId);
      message.success('Đã bắt đầu phiên quiz.');
    } catch (err: any) {
      const msg = err?.response?.data?.message || 'Không thể bắt đầu phiên quiz.';
      message.error(msg);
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
      const questionData = currentQuestion?.data?.data ?? currentQuestion?.data;
      if (questionData) {
        setQuestion(questionData);
        setSession((prev: any) => (prev ? { ...prev, currentQuestionIndex: questionData.orderNumber ?? prev.currentQuestionIndex } : prev));
      }
      await refreshLeaderboard(session.sessionId);
    } catch (err: any) {
      const status = err?.response?.status;
      if (status === 400 || status === 404) {
        setSession((prev: any) => prev ? { ...prev, status: 4 } : prev);
      }
      message.info('Phiên quiz đã kết thúc.');
      throw err;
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

  const fetchCurrentQuestion = async (sid: string) => {
    try {
      const res = await realtimeQuizService.getCurrentQuestion(sid);
      const q = res?.data?.data ?? res?.data;
      if (q) {
        setQuestion(q);
        setSession((prev: any) => (prev ? { ...prev, currentQuestionIndex: q.orderNumber ?? prev.currentQuestionIndex } : prev));
      }
    } catch {
      // ignore
    }
  };

  return {
    createSession,
    startSession,
    nextQuestion,
    updateAdvanceControl,
    refreshLeaderboard,
    fetchCurrentQuestion,
  };
}
