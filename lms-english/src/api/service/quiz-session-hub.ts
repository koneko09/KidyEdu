import { HubConnectionBuilder, type HubConnection } from '@microsoft/signalr';

import { API_BASE_URL } from '@/lib/constants';
import { useAuthStore } from '@/lib/store/auth';

export const buildQuizHubUrl = () => {
  const trimmedBase = API_BASE_URL?.replace(/\/api\/v1\/?$/, '') ?? '';
  return `${trimmedBase}/hubs/quiz-session`;
};

export const quizSessionHub = {
  createConnection(url: string): HubConnection {
    return new HubConnectionBuilder()
      .withUrl(url, {
        accessTokenFactory: () => useAuthStore.getState().getAccessToken() ?? '',
      })
      .withAutomaticReconnect()
      .build();
  },
};
