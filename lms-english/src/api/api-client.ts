import axios from 'axios';
import Cookies from 'js-cookie';
import { useAuthStore } from '@/lib/store/auth';
import { AuthTokenKey } from '@/lib/enums/auth';
import { API_BASE_URL } from '@/lib/constants';
import { authService, loadService } from './service';

export const axiosClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
});

axiosClient.interceptors.request.use((config) => {
  loadService.start();

  const { getAccessToken, setAccessToken } = useAuthStore.getState();
  let token = getAccessToken();

  if (!token) {
    token = Cookies.get(AuthTokenKey.AccessToken);
    if (token) setAccessToken(token);
  }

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

      const { getRefreshToken, setAccessToken, setRefreshToken } = useAuthStore.getState();

      if (!getRefreshToken()) {
        const token = Cookies.get(AuthTokenKey.RefreshToken);
        if (token) setRefreshToken(token);
      }

      if (getRefreshToken()) {
        try {
          // Defer import to avoid circular dependency

          const res = await authService.refreshToken({
            refreshToken: getRefreshToken(),
          });

          if (res.data.isSuccess) {
            setAccessToken(res.data.data.accessToken);
            setRefreshToken(res.data.data.refreshToken);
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
