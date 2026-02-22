import { redirect } from 'react-router-dom';
import { useAuthStore } from '@/lib/store/auth';

type RequiredRole = 'admin' | 'user';

const getDashboardPath = (role: RequiredRole) => {
  return role === 'admin' ? '/admin/dashboard' : '/user/my-courses';
};

const resolveCurrentUserRole = async (): Promise<RequiredRole | null> => {
  const { getAccessToken, getCurrentUser, refreshCurrentUser } = useAuthStore.getState();

  const accessToken = getAccessToken();
  if (!accessToken) {
    return null;
  }

  let currentUser = getCurrentUser();
  if (!currentUser) {
    await refreshCurrentUser();
    currentUser = useAuthStore.getState().getCurrentUser();
  }

  if (!currentUser) {
    return null;
  }

  return currentUser?.roleId == null ? 'user' : 'admin';
};

export const createProtectedLoader = (requiredRole: RequiredRole) => {
  return async () => {
    const role = await resolveCurrentUserRole();
    if (!role) {
      throw redirect(`/login`);
    }

    if (role !== requiredRole) {
      throw redirect(getDashboardPath(role));
    }

    return null;
  };
};
