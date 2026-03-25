import { useEffect, useMemo, useState } from 'react';

import { ENDPOINTS } from '@/api/endpoint';
import { classService } from '@/api/service/class';
import { commonService, notificationService } from '@/api/service';
import { useAuthStore } from '@/lib/store/auth';
import { ClassListType, JoinType } from '@/lib/enums/class';
import { useNavigate } from 'react-router-dom';
import { StarOutlined, TeamOutlined } from '@ant-design/icons';

export const useUserClasses = () => {
  const currentUser = useAuthStore((state) => state.currentUser);
  const getCurrentUser = useAuthStore((state) => state.getCurrentUser);
  const navigate = useNavigate();
  const [joinClasses, setJoinClasses] = useState<any[] | null>(null);
  const [ownedClasses, setOwnedClasses] = useState<any[]>([]);
  const [createOpen, setCreateOpen] = useState(false);
  const [joinOpen, setJoinOpen] = useState(false);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const [deleteClassId, setDeleteClassId] = useState<string | null>(null);
  const [editingClassData, setEditingClassData] = useState<any | null>(null);
  const [activeTab, setActiveTab] = useState(ClassListType.OWNER.toString());

  const fetchClassesByType = async (type: ClassListType) => {
    const isOwnerType = type === ClassListType.OWNER;

    try {
      const response = await classService.getByType(type);
      const mappedList = response.data?.data || [];

      if (isOwnerType) {
        setOwnedClasses(mappedList);
      } else {
        setJoinClasses(mappedList);
      }
    } catch (error: any) {
      notificationService.error(
        error?.response?.data?.message || 'Không thể tải danh sách lớp học.'
      );
    }
  };

  useEffect(() => {
    void getCurrentUser();

    (async () => {
      await fetchClassesByType(ClassListType.OWNER);
    })();
  }, [getCurrentUser]);

  useEffect(() => {
    const isJoinTab = activeTab === ClassListType.JOIN.toString();
    if (!isJoinTab || joinClasses !== null) {
      return;
    }

    (async () => {
      await fetchClassesByType(ClassListType.JOIN);
    })();
  }, [activeTab, joinClasses]);

  const handleCreated = async (payload: any) => {
    try {
      const response = await commonService.create(ENDPOINTS.API_CLASS, payload);
      if (!response.data?.isSuccess) {
        notificationService.error(response.data?.message || 'Tạo lớp học thất bại.');
        return;
      }

      notificationService.success('Tạo lớp học thành công.');
      await fetchClassesByType(ClassListType.OWNER);
    } catch (error: any) {
      notificationService.error(error?.response?.data?.message || 'Tạo lớp học thất bại.');
    }
  };

  const handleUpdated = async (payload: any) => {
    if (!editingClassData?.id) {
      notificationService.error('Không tìm thấy lớp học để cập nhật.');
      return;
    }

    try {
      const response = await commonService.update(
        ENDPOINTS.API_CLASS,
        editingClassData.id,
        payload
      );
      if (!response.data?.isSuccess) {
        notificationService.error(response.data?.message || 'Cập nhật lớp học thất bại.');
        return;
      }

      notificationService.success('Cập nhật lớp học thành công.');
      setEditingClassData(null);
      await fetchClassesByType(ClassListType.OWNER);
    } catch (error: any) {
      notificationService.error(error?.response?.data?.message || 'Cập nhật lớp học thất bại.');
    }
  };

  const handleJoined = async (code: string) => {
    try {
      const response = await classService.joinByCode(code);
      if (!response.data?.isSuccess) {
        notificationService.error(response.data?.message || 'Không thể tham gia lớp học.');
        return;
      }
      if (response.data?.data?.classJoinType == JoinType.AUTO_APPROVE) {
        navigate(`/user/classes/${response.data?.data?.classId}`);
      }
      notificationService.success(response.data?.message || 'Tham gia lớp học thành công.');
      await fetchClassesByType(ClassListType.JOIN);
    } catch (error: any) {
      notificationService.error(error?.response?.data?.message || 'Không thể tham gia lớp học.');
    }
  };

  const handleDelete = (id: string) => {
    setDeleteClassId(id);
    setConfirmDeleteOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!deleteClassId) {
      return;
    }

    try {
      const response = await commonService.delete(ENDPOINTS.API_CLASS, deleteClassId);
      if (!response.data?.isSuccess) {
        notificationService.error(response.data?.message || 'Xóa lớp học thất bại.');
        return;
      }

      notificationService.success('Đã xoá lớp học.');
      setConfirmDeleteOpen(false);
      setDeleteClassId(null);
      await fetchClassesByType(ClassListType.OWNER);
    } catch (error: any) {
      notificationService.error(error?.response?.data?.message || 'Xóa lớp học thất bại.');
    }
  };

  const handleEdit = async (classroom: any) => {
    if (!classroom?.id) {
      notificationService.error('Không tìm thấy ID lớp học.');
      return;
    }

    try {
      const response = await commonService.getById(ENDPOINTS.API_CLASS, classroom.id);
      const classData = response.data?.data || response.data;

      setEditingClassData(classData);
      setCreateOpen(true);
    } catch (error: any) {
      notificationService.error(error?.response?.data?.message || 'Không thể tải dữ liệu lớp học.');
    }
  };

  const tabItems = useMemo(
    () => [
      {
        key: ClassListType.OWNER.toString(),
        label: (
          <span className="inline-flex items-center gap-1.5" style={{ fontFamily: "'Nunito', sans-serif" }}>
            <StarOutlined />
            Lớp của tôi&nbsp;
            <span className="inline-flex items-center justify-center min-w-[1.5rem] h-6 px-1.5 rounded-full bg-violet-100 text-violet-700 text-xs font-bold">
              {(ownedClasses?.length ?? currentUser?.classOwnerIds?.length) || 0}
            </span>
          </span>
        ),
      },
      {
        key: ClassListType.JOIN.toString(),
        label: (
          <span className="inline-flex items-center gap-1.5" style={{ fontFamily: "'Nunito', sans-serif" }}>
            <TeamOutlined />
            Đã tham gia&nbsp;
            <span className="inline-flex items-center justify-center min-w-[1.5rem] h-6 px-1.5 rounded-full bg-teal-100 text-teal-700 text-xs font-bold">
              {(joinClasses?.length ?? currentUser?.classJoinIds?.length) || 0}
            </span>
          </span>
        ),
      },
    ],
    [
      currentUser?.classJoinIds?.length,
      currentUser?.classOwnerIds?.length,
      joinClasses?.length,
      ownedClasses?.length,
    ]
  );

  const activeClasses =
    activeTab === ClassListType.OWNER.toString() ? ownedClasses || [] : joinClasses || [];

  const refreshOwnedClasses = () => {
    void fetchClassesByType(ClassListType.OWNER);
  };

  return {
    currentUser,
    createOpen,
    joinOpen,
    confirmDeleteOpen,
    editingClassData,
    activeTab,
    tabItems,
    activeClasses,
    isOwnerTab: activeTab === ClassListType.OWNER.toString(),
    setCreateOpen,
    setJoinOpen,
    setConfirmDeleteOpen,
    setDeleteClassId,
    setEditingClassData,
    setActiveTab,
    handleCreated,
    handleUpdated,
    handleJoined,
    handleDelete,
    handleConfirmDelete,
    handleEdit,
    refreshOwnedClasses,
  };
};
