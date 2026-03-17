import { redirect } from 'react-router-dom';
import { useAuthStore } from '@/lib/store/auth';
import axiosClient from '@/api/api-client';
import { ENDPOINTS } from '@/api/endpoint';
import { LessonStatus } from '@/lib/enums';

type RequiredRole = 'admin' | 'user';

const getDashboardPath = (role: RequiredRole) => {
  return role === 'admin' ? '/admin/dashboard' : '/user/my-courses';
};

const resolveCurrentUser = async (refresh: boolean = false) => {
  const { getAccessToken, getCurrentUser, refreshCurrentUser } = useAuthStore.getState();
  const accessToken = getAccessToken();

  if (!accessToken) {
    return null;
  }
  if (refresh) {
    await refreshCurrentUser();
  }
  const user = await getCurrentUser();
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

export const profileLoader = async () => {
  const user = await resolveCurrentUser();

  if (!user) {
    throw redirect('/login');
  }
  return user;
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

export const meetingLessonLoader = async ({
  params,
}: {
  params: { classId?: string; lessonId?: string };
}) => {
  const classId = params.classId?.trim();
  const lessonId = params.lessonId?.trim();

  if (!classId || !lessonId) {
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

  try {
    const response = await axiosClient.get(
      `${ENDPOINTS.API_LESSON}/${encodeURIComponent(lessonId)}`
    );
    console.log(response.data);

    const isSuccess = response?.data?.isSuccess;
    const lesson = response?.data?.data;

    if (
      !isSuccess ||
      !lesson ||
      String(lesson.classId) !== classId ||
      lesson.status !== LessonStatus.LIVE
    ) {
      throw redirect('/not-found');
    }

    return lesson;
  } catch {
    throw redirect('/not-found');
  }
};
