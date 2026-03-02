import { useCallback, useEffect, useMemo, useState } from 'react';

import { classService, commonService, notificationService } from '@/api/service';
import { ENDPOINTS } from '@/api/endpoint';
import { CommonStatus, FilterOperator, FilterType } from '@/lib/enums';

export const usePeopleTab = ({ classId }: any) => {
  const [members, setMembers] = useState<any[]>([]);
  const [assignOpen, setAssignOpen] = useState(false);
  const [classRoles, setClassRoles] = useState<any[]>([]);
  const [selectedMember, setSelectedMember] = useState<any | null>(null);
  const [selectedClassRoleId, setSelectedClassRoleId] = useState<string | undefined>(undefined);
  const [confirmRemoveOpen, setConfirmRemoveOpen] = useState(false);
  const [selectedRemoveMember, setSelectedRemoveMember] = useState<any | null>(null);

  const fetchParticipants = useCallback(async () => {
    if (!classId) {
      setMembers([]);
      return;
    }

    try {
      const response = await classService.getParticipants(classId);

      if (response.data?.isSuccess) {
        setMembers(response.data?.data || []);
        return;
      }
      notificationService.error(response.data?.message || 'Không tải được danh sách thành viên.');
    } catch (error: any) {
      notificationService.error(
        error?.response?.data?.message || 'Không tải được danh sách thành viên.'
      );
      setMembers([]);
    }
  }, [classId]);

  useEffect(() => {
    (async () => {
      await fetchParticipants();
    })();
  }, [fetchParticipants]);

  const groupedMembers = useMemo(() => {
    return members.reduce((acc: Record<string, any[]>, member) => {
      const roleName = String(member?.roleName || member?.classRoleName || 'Chưa phân vai trò');
      if (!acc[roleName]) {
        acc[roleName] = [];
      }
      acc[roleName].push(member);
      return acc;
    }, {});
  }, [members]);

  const fetchActiveClassRoles = useCallback(async () => {
    try {
      const request: any = {
        pageIndex: 1,
        pageSize: 1000,
        filters: [
          {
            filterFields: ['Status'],
            value: CommonStatus.ACTIVE,
            condition: FilterOperator.EQUALS,
            filterType: FilterType.SELECT,
          },
        ],
      };
      const response = await commonService.getList(ENDPOINTS.API_CLASS_ROLE, request);

      if (response.data?.isSuccess) {
        setClassRoles(response.data?.data?.list || []);
        return;
      }
      notificationService.error(response.data?.message || 'Không tải được danh sách vai trò lớp.');
    } catch (error: any) {
      notificationService.error(error?.response?.data?.message || 'Không tải được vai trò lớp.');
      setClassRoles([]);
    }
  }, []);

  const handleRemoveMember = useCallback(
    async (member: any) => {
      if (!classId) {
        notificationService.error('Không tìm thấy lớp học.');
        return;
      }

      const userId = member?.userId || member?.id;
      if (!userId) {
        notificationService.error('Không tìm thấy thành viên để xóa.');
        return;
      }

      try {
        const response = await classService.removeMember(classId, userId);
        if (response.data?.isSuccess) {
          notificationService.success('Xóa thành viên thành công.');
          fetchParticipants();
        } else {
          notificationService.error(response.data?.message || 'Xóa thành viên thất bại.');
        }
      } catch (error: any) {
        notificationService.error(error?.response?.data?.message || 'Xóa thành viên thất bại.');
      }
    },
    [classId, fetchParticipants]
  );

  const handleOpenRemoveConfirm = (member: any) => {
    setSelectedRemoveMember(member);
    setConfirmRemoveOpen(true);
  };

  const handleCloseRemoveConfirm = () => {
    setConfirmRemoveOpen(false);
    setSelectedRemoveMember(null);
  };

  const handleConfirmRemoveMember = async () => {
    if (!selectedRemoveMember) {
      notificationService.error('Không tìm thấy thành viên để xóa.');
      return;
    }

    await handleRemoveMember(selectedRemoveMember);
    handleCloseRemoveConfirm();
  };

  const handleOpenAssignRole = async (member: any) => {
    setSelectedMember(member);
    setSelectedClassRoleId(member?.classRoleId || member?.roleId);
    setAssignOpen(true);
    await fetchActiveClassRoles();
  };

  const handleAssignRole = async () => {
    if (!classId) {
      notificationService.error('Không tìm thấy lớp học.');
      return;
    }

    const userId = selectedMember?.userId || selectedMember?.id;
    if (!userId || !selectedClassRoleId) {
      notificationService.warning('Vui lòng chọn vai trò trước khi lưu.');
      return;
    }

    try {
      const response = await classService.assignMemberRole(classId, userId, selectedClassRoleId);
      if (response.data?.isSuccess) {
        notificationService.success('Gán vai trò thành công.');
        setAssignOpen(false);
        setSelectedMember(null);
        setSelectedClassRoleId(undefined);
        fetchParticipants();
      } else {
        notificationService.error(response.data?.message || 'Gán vai trò thất bại.');
      }
    } catch (error: any) {
      notificationService.error(error?.response?.data?.message || 'Gán vai trò thất bại.');
    }
  };

  return {
    members,
    groupedMembers,
    assignOpen,
    classRoles,
    selectedMember,
    selectedClassRoleId,
    confirmRemoveOpen,
    handleOpenAssignRole,
    handleOpenRemoveConfirm,
    handleCloseRemoveConfirm,
    handleConfirmRemoveMember,
    handleAssignRole,
    setAssignOpen,
    setSelectedMember,
    setSelectedClassRoleId,
  };
};
