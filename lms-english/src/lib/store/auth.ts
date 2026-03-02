import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { authService } from '@/api/service/auth';

interface AuthState {
  currentUser?: any;
  accessToken?: string;
  refreshToken?: string;
  isLoggedIn: boolean;

  // Actions
  setTokens: (accessToken: string, refreshToken?: string) => void;
  setCurrentUser: (user: any) => void;
  refreshCurrentUser: () => Promise<void>;
  logout: () => void;
}

const AUTH_STORE_KEY = 'auth-store';

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      currentUser: undefined,
      accessToken: undefined,
      refreshToken: undefined,
      isLoggedIn: false,

      setTokens: (accessToken, refreshToken) => {
        set({
          accessToken,
          refreshToken,
          isLoggedIn: true,
        });
      },

      setCurrentUser: (user) => {
        set({ currentUser: user });
      },

      refreshCurrentUser: async () => {
        try {
          const token = get().accessToken;
          if (!token) return;

          const response = await authService.getCurrentUser();
          const data = response.data;

          if (data) {
            set({ currentUser: data, isLoggedIn: true });
          }
        } catch (error) {
          console.error('Failed to refresh user:', error);
          get().logout();
        }
      },

      logout: () => {
        set({
          accessToken: undefined,
          refreshToken: undefined,
          currentUser: undefined,
          isLoggedIn: false,
        });
      },
    }),
    {
      name: AUTH_STORE_KEY,
      storage: createJSONStorage(() => localStorage),

      // chỉ persist data, không persist function
      partialize: (state) => ({
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        currentUser: state.currentUser,
        isLoggedIn: state.isLoggedIn,
      }),
    }
  )
);
