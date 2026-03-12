import axiosClient from '@/api/api-client';
import { ENDPOINTS } from '@/api/endpoint';

export const lessonAttendanceService = {
  updateStatus(id: string, status: number) {
    return axiosClient.patch(`${ENDPOINTS.API_LESSON_ATTENDANCE}/${id}/status`, { status });
  },

  join(lessonId: string, userId: string) {
    return axiosClient.post(`${ENDPOINTS.API_LESSON_ATTENDANCE}/join`, { lessonId, userId });
  },

  leave(lessonId: string, userId: string) {
    return axiosClient.post(`${ENDPOINTS.API_LESSON_ATTENDANCE}/leave`, { lessonId, userId });
  },
};
