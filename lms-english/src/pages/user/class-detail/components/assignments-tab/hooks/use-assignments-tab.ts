import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { ENDPOINTS } from '@/api/endpoint';
import { commonService, notificationService } from '@/api/service';
import { FilterOperator, FilterType } from '@/lib/enums/filter';

export const useAssignmentsTab = ({ classId }: any) => {
  const navigate = useNavigate();

  const [assignments, setAssignments] = useState<any[]>([]);
  const [totalRow, setTotalRow] = useState(0);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [resetKey, setResetKey] = useState(0);

  const currentRequestRef = useRef<any>({
    pageIndex: 1,
    pageSize: 20,
  });
  const [requestSnapshot, setRequestSnapshot] = useState<any>({
    pageIndex: 1,
    pageSize: 20,
  });

  const fetchAssignments = useCallback(
    async (nextRequest: any) => {
      if (!classId) {
        setAssignments([]);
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

        const response = await commonService.getList(ENDPOINTS.API_ASSIGNMENT, {
          ...nextRequest,
          filters: nextRequest.filters
            ? JSON.stringify([...nextRequest.filters, classFilter])
            : JSON.stringify([classFilter]),
        });

        if (response.data?.isSuccess === false) {
          notificationService.error(response.data?.message || 'Lấy danh sách bài tập thất bại');
          setAssignments([]);
          setTotalRow(0);
          return;
        }

        const data = response.data?.data || response.data;
        setAssignments(data?.list || []);
        setTotalRow(data?.totalRow || 0);
      } catch (error: any) {
        notificationService.error('Lỗi khi tải danh sách bài tập', error?.message);
        setAssignments([]);
        setTotalRow(0);
      }
    },
    [classId]
  );

  useEffect(() => {
    fetchAssignments(currentRequestRef.current);
  }, [fetchAssignments]);

  const handleDelete = (id: string) => {
    setDeleteId(id);
    setDeleteOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!deleteId) {
      notificationService.error('Không tìm thấy ID bài tập');
      return;
    }

    try {
      const response = await commonService.delete(ENDPOINTS.API_ASSIGNMENT, deleteId);
      if (response.data?.isSuccess === false) {
        notificationService.error(response.data?.message || 'Xóa bài tập thất bại');
        return;
      }

      notificationService.success('Xóa bài tập thành công');
      setDeleteOpen(false);
      setDeleteId(null);
      fetchAssignments(currentRequestRef.current);
    } catch (error: any) {
      notificationService.error('Có lỗi khi xóa bài tập', error?.message);
    }
  };

  const openCreatePage = () => {
    if (!classId) {
      notificationService.error('Không tìm thấy lớp học');
      return;
    }

    navigate(`/user/classes/${classId}/assignments/new`);
  };

  const openEditPage = (record: any) => {
    if (!classId || !record?.id) {
      notificationService.error('Không tìm thấy dữ liệu bài tập');
      return;
    }

    navigate(`/user/classes/${classId}/assignments/${record.id}`);
  };

  const openViewPage = (record: any) => {
    if (!classId || !record?.id) {
      notificationService.error('Không tìm thấy dữ liệu bài tập');
      return;
    }

    navigate(`/user/classes/${classId}/assignments/${record.id}?mode=view`);
  };

  const handleSearch = useCallback(
    (searchRequest: any) => {
      const nextRequest: any = {
        ...currentRequestRef.current,
        ...searchRequest,
        pageIndex: 1,
      };

      fetchAssignments(nextRequest);
    },
    [fetchAssignments]
  );

  const handleReset = useCallback(() => {
    setResetKey((prev) => prev + 1);

    const nextRequest: any = {
      ...currentRequestRef.current,
      filters: undefined,
      pageIndex: 1,
    };

    fetchAssignments(nextRequest);
  }, [fetchAssignments]);

  const handlePageChange = useCallback(
    (page: number, pageSize: number) => {
      const nextRequest: any = {
        ...currentRequestRef.current,
        pageIndex: page,
        pageSize,
      };

      fetchAssignments(nextRequest);
    },
    [fetchAssignments]
  );

  return {
    assignments,
    totalRow,
    deleteOpen,
    resetKey,
    requestSnapshot,
    handleDelete,
    handleConfirmDelete,
    openCreatePage,
    openEditPage,
    openViewPage,
    handleSearch,
    handleReset,
    handlePageChange,
    setDeleteOpen,
    setDeleteId,
  };
};
