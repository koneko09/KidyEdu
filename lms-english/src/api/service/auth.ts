import axiosClient from '@/api/api-client';

export interface AuthTokenData {
  accessToken: string;
  refreshToken?: string;
}

export interface AuthResponse {
  isSuccess: boolean;
  data: AuthTokenData;
}

export interface CurrentUserResponse {
  isSuccess: boolean;
  data: unknown;
}

export const authService = {
  url: '/Auth',

  login(request: object) {
    return axiosClient.post<AuthResponse>(`${this.url}/login`, request);
  },

  register(request: object): Promise<any> {
    return axiosClient.post(`${this.url}/register`, request);
  },

  refreshToken() {
    return axiosClient.post<AuthResponse>(`${this.url}/refresh-token`, {});
  },

  logout(request?: object) {
    return axiosClient.post<AuthResponse>(`${this.url}/logout`, request ?? {});
  },

  getCurrentUser() {
    return axiosClient.get<CurrentUserResponse>(`${this.url}/me`);
  },

  getCurrentUserMenu() {
    return axiosClient.get(`${this.url}/me/menu`);
  },

  changeProfile(data: FormData) {
    return axiosClient.put(`${this.url}/me/profile`, data, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  changePassword(data: object) {
    return axiosClient.post(`${this.url}/change-password`, data);
  },
};
