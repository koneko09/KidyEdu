import { create } from 'zustand';
import Cookies from 'js-cookie';
import { AuthTokenKey } from '@/lib/enums/auth';
import { authService } from '@/api/service/auth';

interface AuthState {
  currentUser: any | undefined;
  isLoggedIn: boolean;
  accessToken?: string;
  refreshToken?: string;

  // Getters
  getAccessToken: () => string | undefined;
  getRefreshToken: () => string | undefined;
  getCurrentUser: () => any | undefined;

  // Actions
  setAccessToken: (token: string) => void;
  setRefreshToken: (token: string) => void;
  setCurrentUser: (user: any) => void;
  refreshCurrentUser: () => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  currentUser: undefined,
  isLoggedIn: false,
  accessToken: undefined,
  refreshToken: undefined,

  // 🔹 Getters
  getAccessToken: () => {
    let token = get().accessToken;
    if (!token) {
      const tokenFromCookie = Cookies.get(AuthTokenKey.AccessToken);
      if (tokenFromCookie) {
        token = tokenFromCookie;
        set({ accessToken: token, isLoggedIn: true });
      }
    }
    return token;
  },

  getRefreshToken: () => {
    let token = get().refreshToken;
    if (!token) {
      const tokenFromCookie = Cookies.get(AuthTokenKey.RefreshToken);
      if (tokenFromCookie) {
        token = tokenFromCookie;
        set({ refreshToken: token });
      }
    }
    return token;
  },

  getCurrentUser: () => {
    return get().currentUser;
  },

  setAccessToken: (token) => {
    Cookies.set(AuthTokenKey.AccessToken, token, { expires: 1 });
    set({ accessToken: token, isLoggedIn: true });
  },

  setCurrentUser: (user) => {
    set({ currentUser: user });
  },

  refreshCurrentUser: async () => {
    try {
      const response = await authService.getCurrentUser();

      if (response.data) {
        set({ currentUser: response.data });
      }
    } catch (error: unknown) {
      console.error('Failed to refresh current user:', error);
    }
  },

  setRefreshToken: (token) => {
    Cookies.set(AuthTokenKey.RefreshToken, token, { expires: 7 });
    set({ refreshToken: token });
  },

  logout: () => {
    Cookies.remove(AuthTokenKey.AccessToken);
    Cookies.remove(AuthTokenKey.RefreshToken);
    set({
      accessToken: undefined,
      refreshToken: undefined,
      isLoggedIn: false,
      currentUser: undefined,
    });
  },
}));
