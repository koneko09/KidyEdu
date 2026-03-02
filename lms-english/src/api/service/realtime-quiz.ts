import { HubConnection, HubConnectionBuilder } from '@microsoft/signalr';
import axiosClient from '@/api/api-client';
import { ENDPOINTS } from '@/api/endpoint';
import { API_BASE_URL } from '@/lib/constants';
import { useAuthStore } from '@/lib/store/auth';

export interface RealtimeSessionView {
  sessionId: string;
  assignmentId: string;
  assignmentTitle?: string;
  hostFullName?: string;
  status: number;
  currentQuestionIndex: number;
  questionEndsAt?: string;
  totalQuestions: number;
  startedAt?: string;
  startMode?: number;
  scheduledStartAt?: string;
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

const url = ENDPOINTS.API_REALTIME_QUIZ;

const buildHubUrl = () => {
  const trimmedBase = API_BASE_URL?.replace(/\/api\/v1\/?$/, '') ?? '';
  return `${trimmedBase}/hubs/quiz-session`;
};

export const realtimeQuizService = {
  createSession(request: {
    assignmentId: string;
    timePerQuestionSec?: number;
    allowLateJoin?: boolean;
    mode?: number;
    startMode?: number;
    scheduledStartAt?: string;
    questionAdvanceMode?: number;
    hostCanForceNext?: boolean;
  }) {
    return axiosClient.post<RealtimeSessionView>(`${url}/sessions`, request);
  },

  getActiveSessions(classId: string) {
    return axiosClient.get<RealtimeSessionView[]>(`${url}/classes/${classId}/sessions`);
  },

  joinSession(sessionId: string) {
    return axiosClient.post(`${url}/sessions/${sessionId}/join`);
  },

  startSession(sessionId: string) {
    return axiosClient.post(`${url}/sessions/${sessionId}/start`);
  },

  nextQuestion(sessionId: string) {
    return axiosClient.post(`${url}/sessions/${sessionId}/next`);
  },

  updateStartControl(
    sessionId: string,
    request: {
      startMode: number;
      scheduledStartAt?: string | null;
    }
  ) {
    return axiosClient.patch<RealtimeSessionView>(
      `${url}/sessions/${sessionId}/start-control`,
      request
    );
  },

  updateAdvanceControl(
    sessionId: string,
    request: {
      questionAdvanceMode: number;
      hostCanForceNext: boolean;
      isAutoAdvancePaused: boolean;
    }
  ) {
    return axiosClient.patch<RealtimeSessionView>(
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

  createHubConnection(): HubConnection {
    return new HubConnectionBuilder()
      .withUrl(buildHubUrl(), {
        accessTokenFactory: () => useAuthStore.getState().accessToken ?? '',
      })
      .withAutomaticReconnect()
      .build();
  },
};
