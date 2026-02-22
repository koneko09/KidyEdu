import { useLoadingStore } from '@/lib/store/loading';

export { useLoadingState } from '@/lib/store/loading';

export const loadService = {
  start() {
    useLoadingStore.getState().startLoading();
  },

  stop() {
    useLoadingStore.getState().stopLoading();
  },

  reset() {
    useLoadingStore.getState().resetLoading();
  },

  isLoading() {
    return useLoadingStore.getState().spinning;
  },
};
