import { HubConnectionBuilder, type HubConnection } from '@microsoft/signalr';

import { API_BASE_URL } from '@/lib/constants';
import { useAuthStore } from '@/lib/store/auth';

/**
 * Build a full hub URL from a path, stripping the /api/v1 suffix from the base URL.
 * @example buildHubUrl('hubs/quiz-session')
 */
export const buildHubUrl = (hubPath: string): string => {
  const trimmedBase = API_BASE_URL?.replace(/\/api\/v1\/?$/, '') ?? '';
  return `${trimmedBase}/${hubPath.replace(/^\//, '')}`;
};

export const signalRHub = {
  createConnection(url: string): HubConnection {
    return new HubConnectionBuilder()
      .withUrl(url, {
        accessTokenFactory: () => useAuthStore.getState().getAccessToken() ?? '',
      })
      .withAutomaticReconnect()
      .build();
  },
};
