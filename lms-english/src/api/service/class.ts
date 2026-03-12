import axiosClient from '@/api/api-client';
import { ENDPOINTS } from '@/api/endpoint';
import type { ClassListType } from '@/lib/enums/class';

export const classService = {
  getByType(type: ClassListType) {
    return axiosClient.get(`${ENDPOINTS.API_CLASS}/by-type/${type}`);
  },

  open(classId: any) {
    return axiosClient.post(`${ENDPOINTS.API_CLASS_MANAGEMENT}/${classId}/open`);
  },

  close(classId: any) {
    return axiosClient.post(`${ENDPOINTS.API_CLASS_MANAGEMENT}/${classId}/close`);
  },

  joinByCode(joinCode: string): Promise<any> {
    return axiosClient.post(`${ENDPOINTS.API_CLASS_MANAGEMENT}/join-by-code/${joinCode}`);
  },

  renewJoinCode(classId: string): Promise<any> {
    return axiosClient.post(`${ENDPOINTS.API_CLASS_MANAGEMENT}/${classId}/renew-join-code`);
  },

  getParticipants(classId: string): Promise<any> {
    return axiosClient.get(`${ENDPOINTS.API_CLASS_MANAGEMENT}/${classId}/participants`);
  },

  getPendingRequests(classId: string): Promise<any> {
    return axiosClient.get(`${ENDPOINTS.API_CLASS_MANAGEMENT}/${classId}/join-requests/pending`);
  },

  approveJoinRequest(requestId: string): Promise<any> {
    return axiosClient.post(`${ENDPOINTS.API_CLASS_MANAGEMENT}/join-requests/approve`, {
      requestId,
    });
  },

  rejectJoinRequest(requestId: string): Promise<any> {
    return axiosClient.post(`${ENDPOINTS.API_CLASS_MANAGEMENT}/join-requests/reject`, {
      requestId,
    });
  },

  removeMember(classId: string, userId: string): Promise<any> {
    return axiosClient.post(`${ENDPOINTS.API_CLASS_MANAGEMENT}/remove-member`, {
      classId,
      userId,
    });
  },

  assignMemberRole(classId: string, userId: string, classRoleId: string): Promise<any> {
    return axiosClient.post(`${ENDPOINTS.API_CLASS_MANAGEMENT}/assign-member-role`, {
      classId,
      userId,
      classRoleId,
    });
  },
};
