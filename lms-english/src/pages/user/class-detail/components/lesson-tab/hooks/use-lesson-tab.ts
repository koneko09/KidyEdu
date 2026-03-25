import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { ENDPOINTS } from '@/api/endpoint';
import { commonService, lessonService, notificationService } from '@/api/service';
import { FilterOperator, FilterType } from '@/lib/enums/filter';
import { useAuthStore } from '@/lib/store/auth';
import { LessonType } from '@/lib/enums';
import { canJoinLesson, canStartLesson } from '../utils';

export const useLessonTab = ({ classId }: any) => {
  const navigate = useNavigate();
  const currentUser = useAuthStore((state) => state.currentUser);

  const [lessons, setLessons] = useState<any[]>([]);
  const [totalRow, setTotalRow] = useState(0);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingLesson, setEditingLesson] = useState<any | null>(null);

  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const currentRequestRef = useRef<any>({
    pageIndex: 1,
    pageSize: 20,
  });
  const [requestSnapshot, setRequestSnapshot] = useState<any>({
    pageIndex: 1,
    pageSize: 20,
  });

  const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

  const resolveJoinableLesson = useCallback(async (lessonId: string) => {
    for (let attempt = 0; attempt < 6; attempt += 1) {
      const latest = await commonService.getById(ENDPOINTS.API_LESSON, lessonId);
      const latestLesson = latest.data?.data || latest.data;

      if (latestLesson?.id && canJoinLesson(latestLesson)) {
        return latestLesson;
      }

      await wait(700);
    }

    return null;
  }, []);

  const fetchLessons = useCallback(
    async (nextRequest: any) => {
      if (!classId) {
        setLessons([]);
        setTotalRow(0);
        return;
      }

      try {
        currentRequestRef.current = nextRequest;
        setRequestSnapshot(nextRequest);

        const classFilter: any = {
          filterFields: ['ClassId'],
          value: classId,
          condition: FilterOperator.EQUALS,
          filterType: FilterType.INPUT,
        };

        const response = await commonService.getList(ENDPOINTS.API_LESSON, {
          ...nextRequest,
          filters: nextRequest.filters
            ? JSON.stringify([...nextRequest.filters, classFilter])
            : JSON.stringify([classFilter]),
        });

        if (response.data?.isSuccess === false) {
          notificationService.error(response.data?.message || 'Lấy danh sách buổi học thất bại');
          setLessons([]);
          setTotalRow(0);
          return;
        }

        const data = response.data?.data || response.data;
        setLessons(data?.list || []);
        setTotalRow(data?.totalRow || 0);
      } catch {
        notificationService.error('Lỗi khi tải danh sách buổi học');
        setLessons([]);
        setTotalRow(0);
      }
    },
    [classId]
  );

  useEffect(() => {
    fetchLessons(currentRequestRef.current);
  }, [fetchLessons]);

  const openCreateModal = () => {
    setEditingLesson(null);
    setModalOpen(true);
  };

  const openEditModal = (lesson: any) => {
    setEditingLesson(lesson);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingLesson(null);
  };

  const onDeleteClick = (id: string) => {
    setDeleteId(id);
    setDeleteOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!deleteId) {
      return;
    }

    try {
      const response = await commonService.delete(ENDPOINTS.API_LESSON, deleteId);
      if (response.data?.isSuccess === false) {
        notificationService.error(response.data?.message || 'Xóa buổi học thất bại');
        return;
      }

      notificationService.success('Xóa buổi học thành công');
      setDeleteOpen(false);
      setDeleteId(null);
      fetchLessons(currentRequestRef.current);
    } catch {
      notificationService.error('Có lỗi khi xóa buổi học');
    }
  };

  const handleSaveLesson = async (payload: any) => {
    try {
      if (editingLesson?.id) {
        const response = await commonService.update(
          ENDPOINTS.API_LESSON,
          editingLesson.id,
          payload
        );
        if (response.data?.isSuccess === false) {
          notificationService.error(response.data?.message || 'Cập nhật buổi học thất bại');
          return false;
        }
        notificationService.success('Cập nhật buổi học thành công');
      } else {
        const response = await commonService.create(ENDPOINTS.API_LESSON, payload);
        if (response.data?.isSuccess === false) {
          notificationService.error(response.data?.message || 'Tạo buổi học thất bại');
          return false;
        }

        const createdLesson = response.data?.data || response.data;
        notificationService.success('Tạo buổi học thành công');

        if (
          payload?.type === LessonType.INSTANT &&
          classId &&
          createdLesson?.id
        ) {
          try {
            // Với buổi học tức thì, cần mở phòng trước khi điều hướng vào trang meeting.
            // Nếu vào ngay khi status chưa LIVE hoặc roomCode chưa có sẽ dễ gặp màn trắng/redirect not-found.
            await lessonService.openRoom(createdLesson.id);
            const latestLesson = await resolveJoinableLesson(createdLesson.id);

            if (latestLesson?.id && canJoinLesson(latestLesson)) {
              closeModal();
              fetchLessons(currentRequestRef.current);
              navigate(`/user/classes/${classId}/lessons/${latestLesson.id}`);
              return true;
            }

            notificationService.error('Phòng học chưa sẵn sàng, vui lòng thử mở lại sau vài giây');
            return false;
          } catch {
            notificationService.error('Không thể mở phòng học trực tuyến');
            return false;
          }
        }
      }

      closeModal();
      fetchLessons(currentRequestRef.current);
      return true;
    } catch {
      notificationService.error('Có lỗi khi lưu buổi học');
      return false;
    }
  };

  const startMeeting = useCallback(
    async (lesson: any) => {
      if (!classId || !lesson?.id) {
        return;
      }

      const ownerIds = currentUser?.classOwnerIds;
      const isClassOwner =
        Array.isArray(ownerIds) &&
        ownerIds.some((item: any) => String(item?.id ?? item?.classId ?? item) === classId);

      if (!canStartLesson(lesson, isClassOwner)) {
        notificationService.warning('Bạn không thể bắt đầu họp ở thời điểm hiện tại');
        return;
      }

      try {
        const response = await lessonService.openRoom(lesson.id);

        if (response.data?.isSuccess === false) {
          const latestLesson = await resolveJoinableLesson(lesson.id);

          if (!latestLesson || !canJoinLesson(latestLesson)) {
            notificationService.error(response.data?.message || 'Mở phòng học thất bại');
            return;
          }
        }

        fetchLessons(currentRequestRef.current);
      } catch {
        try {
          const latestLesson = await resolveJoinableLesson(lesson.id);

          if (!latestLesson || !canJoinLesson(latestLesson)) {
            notificationService.error('Có lỗi khi mở phòng học');
            return;
          }
        } catch {
          notificationService.error('Có lỗi khi mở phòng học');
          return;
        }
      }

      navigate(`/user/classes/${classId}/lessons/${lesson.id}`);
    },
    [classId, currentUser?.classOwnerIds, fetchLessons, navigate, resolveJoinableLesson]
  );

  const joinMeeting = useCallback(
    async (lesson: any) => {
      if (!classId || !lesson?.id) {
        return;
      }

      if (!canJoinLesson(lesson)) {
        notificationService.warning('Phòng học chưa tới giờ hoặc đã kết thúc, không thể tham gia');
        return;
      }

      navigate(`/user/classes/${classId}/lessons/${lesson.id}`);
    },
    [classId, navigate]
  );

  const handlePageChange = useCallback(
    (page: number, pageSize: number) => {
      const nextRequest: any = {
        ...currentRequestRef.current,
        pageIndex: page,
        pageSize,
      };

      fetchLessons(nextRequest);
    },
    [fetchLessons]
  );

  return {
    lessons,
    totalRow,
    requestSnapshot,
    modalOpen,
    editingLesson,
    deleteOpen,
    isClassOwner:
      Array.isArray(currentUser?.classOwnerIds) &&
      !!classId &&
      currentUser.classOwnerIds.some(
        (item: any) => String(item?.id ?? item?.classId ?? item) === classId
      ),
    openCreateModal,
    openEditModal,
    closeModal,
    onDeleteClick,
    handleConfirmDelete,
    handleSaveLesson,
    startMeeting,
    joinMeeting,
    handlePageChange,
    setDeleteOpen,
    setDeleteId,
  };
};
