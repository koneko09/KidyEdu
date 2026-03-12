import axiosClient from '@/api/api-client';
import { ENDPOINTS } from '@/api/endpoint';

export const lessonService = {
  openRoom(lessonId: string) {
    return axiosClient.post(`${ENDPOINTS.API_LESSON}/${lessonId}/open-room`, {});
  },

  endLesson(lessonId: string) {
    return axiosClient.post(`${ENDPOINTS.API_LESSON}/${lessonId}/end`, {});
  },
};
