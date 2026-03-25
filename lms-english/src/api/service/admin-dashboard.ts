import axiosClient from '../api-client';
import { ENDPOINTS } from '../endpoint';

export interface AdminDashboardOverview {
  totalUsers: number;
  totalStudents: number;
  classMembersLast7Days: number;
  classMembersPrevious7Days: number;
  totalClasses: number;
  classesCreatedLast7Days: number;
  pendingAssignmentSlots: number;
  teacherCount: number;
  openClassesCount: number;
  averageAssignmentCompletionPercent: number;
  trendLast6Months: Array<{
    name: string;
    newClassMembers: number;
    newUsers: number;
    newClasses: number;
  }>;
  recentActivities: Array<{
    key: string;
    action: string;
    userDisplay: string;
    timestamp: string;
  }>;
}

export const adminDashboardService = {
  getOverview() {
    return axiosClient.get<{ isSuccess: boolean; message?: string; data?: AdminDashboardOverview }>(
      `${ENDPOINTS.API_ADMIN_DASHBOARD}/overview`,
    );
  },
};
