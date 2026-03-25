import { useMemo, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { lessonAttendanceService, lessonService, notificationService } from '@/api/service';
import { useAuthStore } from '@/lib/store/auth';

export const useMeetingRoom = () => {
  const { lessonId, classId } = useParams();
  const navigate = useNavigate();
  const currentUser = useAuthStore((state) => state.currentUser);

  const joinAttendanceCalledRef = useRef(false);
  const leaveAttendanceCalledRef = useRef(false);
  const endLessonCalledRef = useRef(false);

  const isClassOwner = useMemo(() => {
    const ownerIds = currentUser?.classOwnerIds;
    return (
      !!classId &&
      Array.isArray(ownerIds) &&
      ownerIds.some((item: any) => String(item?.id ?? item?.classId ?? item) === classId)
    );
  }, [classId, currentUser?.classOwnerIds]);

  const jitsiUserInfo = useMemo(
    () => ({
      displayName:
        [currentUser?.firstName, currentUser?.lastName].filter(Boolean).join(' ') ||
        currentUser?.userName ||
        'User',
      email: currentUser?.email || undefined,
      avatarURL: currentUser?.avatar || undefined,
    }),
    [
      currentUser?.avatar,
      currentUser?.email,
      currentUser?.firstName,
      currentUser?.lastName,
      currentUser?.userName,
    ]
  );

  const handleJoinAttendance = async () => {
    if (joinAttendanceCalledRef.current || !lessonId || !currentUser?.id) {
      return;
    }

    joinAttendanceCalledRef.current = true;

    try {
      const response = await lessonAttendanceService.join(lessonId, currentUser.id);

      if (response.data?.isSuccess === false) {
        joinAttendanceCalledRef.current = false;
        notificationService.warning(
          response.data?.message || 'Không thể ghi nhận tham gia buổi học'
        );
      }
    } catch {
      joinAttendanceCalledRef.current = false;
      notificationService.warning('Có lỗi khi ghi nhận tham gia buổi học');
    }
  };

  const handleLeaveAttendance = async () => {
    if (leaveAttendanceCalledRef.current || !lessonId || !currentUser?.id) {
      return;
    }

    leaveAttendanceCalledRef.current = true;

    try {
      await lessonAttendanceService.leave(lessonId, currentUser.id);
    } catch {
      leaveAttendanceCalledRef.current = false;
      notificationService.warning('Có lỗi khi ghi nhận rời buổi học');
    }
  };

  const handleEndLesson = async () => {
    if (endLessonCalledRef.current || !lessonId || !classId) {
      return;
    }

    if (isClassOwner) {
      endLessonCalledRef.current = true;
      try {
        await lessonService.endLesson(lessonId);
        navigate(`/user/classes/${classId}?tab=lessons`);
      } catch {
        endLessonCalledRef.current = false;
        notificationService.warning('Có lỗi khi kết thúc buổi học');
      }
    } else {
      // Học sinh: buổi học đã kết thúc hoặc rời phòng → ghi nhận rời + chuyển về trang lớp
      void handleLeaveAttendance();
      navigate(`/user/classes/${classId}?tab=lessons&lessonEnded=1`);
    }
  };

  return {
    jitsiUserInfo,
    handleJoinAttendance,
    handleLeaveAttendance,
    handleEndLesson,
  };
};
