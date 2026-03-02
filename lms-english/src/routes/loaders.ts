import { redirect } from 'react-router-dom';
import { useAuthStore } from '@/lib/store/auth';

type RequiredRole = 'admin' | 'user';

const getDashboardPath = (role: RequiredRole) => {
  return role === 'admin' ? '/admin/dashboard' : '/user/my-courses';
};

const resolveCurrentUser = async (reload: boolean = false) => {
  const { accessToken, currentUser, refreshCurrentUser } = useAuthStore.getState();

  if (!accessToken) {
    return null;
  }

  let user = currentUser;
  if (!user || reload) {
    await refreshCurrentUser();
    user = useAuthStore.getState().currentUser;
  }

  return user || null;
};

const containsClassId = (ids: any, classId: string) => {
  if (!Array.isArray(ids)) {
    return false;
  }

  return ids.some((item) => {
    const value = item?.id ?? item?.classId ?? item;
    return String(value) === classId;
  });
};

const resolveCurrentUserRole = async (): Promise<RequiredRole | null> => {
  const user = await resolveCurrentUser();

  if (!user) {
    return null;
  }

  return user?.roleId == null ? 'user' : 'admin';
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

export const classDetailLoader = async ({ params }: { params: { classId?: string } }) => {
  const classId = params.classId;

  if (!classId) {
    throw redirect('/not-found');
  }

  const user = await resolveCurrentUser(true);

  if (!user) {
    throw redirect('/login');
  }

  const canAccessClass =
    containsClassId(user?.classOwnerIds, classId) || containsClassId(user?.classJoinIds, classId);

  if (!canAccessClass) {
    throw redirect('/not-found');
  }

  return null;
};
