import axiosClient from '@/api/api-client';
import { ENDPOINTS } from '@/api/endpoint';
export { QuizSessionStatus } from '@/lib/enums/status';

export interface RealtimeSessionView {
  sessionId: string;
  classId: string;
  sessionTitle?: string;
  hostFullName?: string;
  status: number;
  currentQuestionIndex: number;
  questionEndsAt?: string;
  totalQuestions: number;
  startedAt?: string;
  startMode?: number;
  scheduledStartAt?: string;
  lobbyOpenAt?: string;
  joinCloseAt?: string;
  questionAdvanceMode?: number;
  hostCanForceNext?: boolean;
  isAutoAdvancePaused?: boolean;
}

export interface RealtimeAnswerOption {
  answerId: string;
  content?: string;
}

export interface RealtimeQuestionView {
  questionId: string;
  orderNumber: number;
  content?: string;
  type: number;
  endsAt?: string;
  isLastQuestion?: boolean;
  answers: RealtimeAnswerOption[];
}

export interface RealtimeLeaderboardItem {
  userId: string;
  fullName?: string;
  score: number;
  correctCount: number;
  streak: number;
  rank: number;
}

export interface MyWrongQuestionResult {
  orderNumber: number;
  questionContent: string;
  correctAnswerContents: string[];
  myAnswerContents: string[];
}

export interface MyQuizResultsView {
  totalQuestions: number;
  correctCount: number;
  wrongQuestions: MyWrongQuestionResult[];
}

export interface RealtimeQuestionOptionStatsView {
  answerId: string;
  content: string;
  isCorrect: boolean;
  count: number;
}

export interface RealtimeQuestionStatsView {
  questionId: string;
  questionType: number;
  totalAnswered: number;
  correctCount: number;
  options: RealtimeQuestionOptionStatsView[];
}

const url = ENDPOINTS.API_REALTIME_QUIZ;

export const realtimeQuizService = {
  createSession(request: {
    classId: string;
    questionIds: string[];
    allowLateJoin?: boolean;
    mode?: number;
    startMode?: number;
    scheduledStartAt?: string;
    lobbyOpenAt?: string;
    joinCloseAt?: string;
    questionAdvanceMode?: number;
    hostCanForceNext?: boolean;
  }) {
    return axiosClient.post<RealtimeSessionView>(`${url}/sessions`, request);
  },

  joinSession(sessionId: string) {
    return axiosClient.post(`${url}/sessions/${sessionId}/join`);
  },

  openLobbySession(sessionId: string) {
    return axiosClient.post(`${url}/sessions/${sessionId}/open-lobby`);
  },

  startSession(sessionId: string) {
    return axiosClient.post(`${url}/sessions/${sessionId}/start`);
  },

  nextQuestion(sessionId: string) {
    return axiosClient.post(`${url}/sessions/${sessionId}/next`);
  },

  updateAdvanceControl(
    sessionId: string,
    request: {
      questionAdvanceMode: number;
      hostCanForceNext: boolean;
      isAutoAdvancePaused: boolean;
    }
  ) {
    return axiosClient.post<RealtimeSessionView>(
      `${url}/sessions/${sessionId}/advance-control`,
      request
    );
  },

  getCurrentQuestion(sessionId: string) {
    return axiosClient.get<RealtimeQuestionView>(`${url}/sessions/${sessionId}/current-question`);
  },

  submitAnswer(sessionId: string, request: { selectedAnswerId?: string; answerContent?: string }) {
    return axiosClient.post(`${url}/sessions/${sessionId}/submit`, request);
  },

  getLeaderboard(sessionId: string) {
    return axiosClient.get<RealtimeLeaderboardItem[]>(`${url}/sessions/${sessionId}/leaderboard`);
  },

  getMyQuizResults(sessionId: string) {
    return axiosClient.get<MyQuizResultsView>(`${url}/sessions/${sessionId}/my-results`);
  },

  getQuestionStats(sessionId: string, questionId: string) {
    return axiosClient.get<RealtimeQuestionStatsView>(`${url}/sessions/${sessionId}/question-stats`, {
      params: { questionId },
    });
  },
};
