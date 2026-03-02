import axios from 'axios';
import { useAuthStore } from '@/lib/store/auth';
import { API_BASE_URL } from '@/lib/constants';
import { authService, loadService } from './service';

export const axiosClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
});

axiosClient.interceptors.request.use((config) => {
  loadService.start();

  const { accessToken } = useAuthStore.getState();
  const token = accessToken;

  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

axiosClient.interceptors.response.use(
  (response) => {
    loadService.stop();
    return response;
  },
  async (error) => {
    loadService.stop();

    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      const { refreshToken, setTokens } = useAuthStore.getState();

      if (refreshToken) {
        try {
          // Defer import to avoid circular dependency

          const res = await authService.refreshToken({
            refreshToken,
          });

          if (res.data.isSuccess) {
            setTokens(res.data.data.accessToken, res.data.data.refreshToken);
            return axiosClient(originalRequest);
          } else {
            useAuthStore.getState().logout();
            window.location.href = '/login';
          }
        } catch {
          useAuthStore.getState().logout();
          window.location.href = '/login';
        }
      }
    }

    return Promise.reject(error);
  }
);

export default axiosClient;
