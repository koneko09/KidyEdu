import { create } from 'zustand';
import Cookies from 'js-cookie';
import { authService } from '@/api/service/auth';

const ACCESS_TOKEN_COOKIE = 'access_token';
// 1 hour in days for js-cookie
const ACCESS_TOKEN_EXPIRES = 1 / 24;

interface AuthState {
  currentUser?: any;
  accessToken?: string;

  // Actions
  getAccessToken: () => string | undefined;
  setTokens: (accessToken: string) => void;
  setCurrentUser: (user: any) => void;
  refreshCurrentUser: () => Promise<void>;
  getCurrentUser: () => Promise<any | undefined>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()((set, get) => ({
  currentUser: undefined,
  accessToken: undefined,

  getAccessToken: () => {
    const memToken = get().accessToken;
    if (memToken) return memToken;
    const cookieToken = Cookies.get(ACCESS_TOKEN_COOKIE);
    if (cookieToken) {
      set({ accessToken: cookieToken });
    }
    return cookieToken;
  },

  setTokens: (accessToken) => {
    Cookies.set(ACCESS_TOKEN_COOKIE, accessToken, { expires: ACCESS_TOKEN_EXPIRES });
    set({ accessToken });
  },

  setCurrentUser: (user) => {
    set({ currentUser: user });
  },

  refreshCurrentUser: async () => {
    try {
      const token = get().getAccessToken();
      if (!token) return;

      const response = await authService.getCurrentUser();
      const data = response.data;

      if (data) {
        set({ currentUser: data });
      }
    } catch (error) {
      console.error('Failed to refresh user:', error);
      get().logout();
    }
  },

  getCurrentUser: async () => {
    const token = get().getAccessToken();
    if (!token) return undefined;

    const user = get().currentUser;
    if (user) return user;

    await get().refreshCurrentUser();
    return get().currentUser;
  },

  logout: () => {
    Cookies.remove(ACCESS_TOKEN_COOKIE);
    set({
      accessToken: undefined,
      currentUser: undefined,
    });
  },
}));
