import { create } from 'zustand';

interface LoadingState {
  pendingRequests: number;
  spinning: boolean;
  startLoading: () => void;
  stopLoading: () => void;
  resetLoading: () => void;
}

export const useLoadingStore = create<LoadingState>((set, get) => ({
  pendingRequests: 0,
  spinning: false,

  startLoading: () => {
    const nextPendingRequests = get().pendingRequests + 1;
    set({ pendingRequests: nextPendingRequests, spinning: true });
  },

  stopLoading: () => {
    const nextPendingRequests = Math.max(0, get().pendingRequests - 1);
    set({ pendingRequests: nextPendingRequests, spinning: nextPendingRequests > 0 });
  },

  resetLoading: () => {
    set({ pendingRequests: 0, spinning: false });
  },
}));

export const useLoadingState = () => useLoadingStore((state) => state.spinning);
