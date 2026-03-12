import axios from 'axios';
import { useAuthStore } from '@/lib/store/auth';
import { API_BASE_URL } from '@/lib/constants';
import { authService, loadService } from './service';

export const axiosClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  withCredentials: true,
});

axiosClient.interceptors.request.use((config) => {
  loadService.start();

  const token = useAuthStore.getState().getAccessToken();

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

      const { setTokens } = useAuthStore.getState();

      try {
        const res = await authService.refreshToken();

        if (res.data.isSuccess && res.data.data?.accessToken) {
          setTokens(res.data.data.accessToken);
          return axiosClient(originalRequest);
        }
      } catch {
        // handled below
      }

      useAuthStore.getState().logout();
      window.location.href = '/login';
    }

    return Promise.reject(error);
  }
);

export default axiosClient;
