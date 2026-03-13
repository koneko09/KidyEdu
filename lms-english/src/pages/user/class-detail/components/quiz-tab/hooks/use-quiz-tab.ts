import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { ENDPOINTS, HUB_ENDPOINTS } from '@/api/endpoint';
import { commonService, notificationService } from '@/api/service';
import { buildHubUrl, signalRHub } from '@/api/service/hub';
import { FilterOperator, FilterType } from '@/lib/enums/filter';

export const useQuizTab = ({ classId }: any) => {
  const navigate = useNavigate();

  const [quizSessions, setQuizSessions] = useState<any[]>([]);
  const [totalRow, setTotalRow] = useState(0);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [resetKey, setResetKey] = useState(0);

  const currentRequestRef = useRef<any>({
    pageIndex: 1,
    pageSize: 20,
    orderByColumn: 'LobbyOpenAt',
    orderByType: 'DESC',
  });
  const [requestSnapshot, setRequestSnapshot] = useState<any>({
    pageIndex: 1,
    pageSize: 20,
    orderByColumn: 'LobbyOpenAt',
    orderByType: 'DESC',
  });

  const fetchQuizSessions = useCallback(
    async (nextRequest: any) => {
      if (!classId) {
        setQuizSessions([]);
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

        const response = await commonService.getList(ENDPOINTS.API_QUIZ_SESSION, {
          ...nextRequest,
          filters: nextRequest.filters
            ? JSON.stringify([...nextRequest.filters, classFilter])
            : JSON.stringify([classFilter]),
        });

        if (response.data?.isSuccess === false) {
          notificationService.error(response.data?.message || 'Lấy danh sách quiz thất bại');
          setQuizSessions([]);
          setTotalRow(0);
          return;
        }

        const data = response.data?.data || response.data;
        setQuizSessions(data?.list || []);
        setTotalRow(data?.totalRow || 0);
      } catch (error: any) {
        notificationService.error('Lỗi khi tải danh sách quiz', error?.message);
        setQuizSessions([]);
        setTotalRow(0);
      }
    },
    [classId]
  );

  useEffect(() => {
    fetchQuizSessions(currentRequestRef.current);
  }, [fetchQuizSessions]);

  // Lắng nghe sự kiện SignalR để cập nhật trạng thái session trong list
  useEffect(() => {
    if (!classId) return;

    const connection = signalRHub.createConnection(buildHubUrl(HUB_ENDPOINTS.QUIZ_SESSION));

    connection.on('SessionStatusChanged', (payload: { sessionId: string; status: number }) => {
      setQuizSessions((prev) =>
        prev.map((s) => (s.id === payload.sessionId ? { ...s, status: payload.status } : s))
      );
    });

    connection
      .start()
      .then(() => connection.invoke('JoinClassGroup', classId))
      .catch(() => {});

    return () => {
      void connection.invoke('LeaveClassGroup', classId).catch(() => {});
      void connection.stop();
    };
  }, [classId]);

  const handleJoin = (record: any) => {
    if (!record?.id) return;
    navigate(`/user/quiz-play/${record.id}`);
  };

  const handleDelete = (id: string) => {
    setDeleteId(id);
    setDeleteOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!deleteId) {
      notificationService.error('Không tìm thấy ID quiz');
      return;
    }

    try {
      const response = await commonService.delete(ENDPOINTS.API_QUIZ_SESSION, deleteId);
      if (response.data?.isSuccess === false) {
        notificationService.error(response.data?.message || 'Xóa quiz thất bại');
        return;
      }

      notificationService.success('Xóa quiz thành công');
      setDeleteOpen(false);
      setDeleteId(null);
      fetchQuizSessions(currentRequestRef.current);
    } catch (error: any) {
      notificationService.error('Có lỗi khi xóa quiz', error?.message);
    }
  };

  const openCreatePage = () => {
    if (!classId) {
      notificationService.error('Không tìm thấy lớp học');
      return;
    }

    navigate(`/user/classes/${classId}/quiz/new`);
  };

  const openEditPage = (record: any) => {
    if (!classId || !record?.id) {
      notificationService.error('Không tìm thấy dữ liệu quiz');
      return;
    }

    navigate(`/user/classes/${classId}/quiz/${record.id}`);
  };

  const openViewPage = (record: any) => {
    if (!classId || !record?.id) {
      notificationService.error('Không tìm thấy dữ liệu quiz');
      return;
    }

    navigate(`/user/classes/${classId}/quiz/${record.id}?mode=view`);
  };

  const handleSearch = useCallback(
    (searchRequest: any) => {
      const nextRequest: any = {
        ...currentRequestRef.current,
        ...searchRequest,
        pageIndex: 1,
      };

      fetchQuizSessions(nextRequest);
    },
    [fetchQuizSessions]
  );

  const handleReset = useCallback(() => {
    setResetKey((prev) => prev + 1);

    const nextRequest: any = {
      ...currentRequestRef.current,
      filters: undefined,
      pageIndex: 1,
    };

    fetchQuizSessions(nextRequest);
  }, [fetchQuizSessions]);

  const handlePageChange = useCallback(
    (page: number, pageSize: number) => {
      const nextRequest: any = {
        ...currentRequestRef.current,
        pageIndex: page,
        pageSize,
      };

      fetchQuizSessions(nextRequest);
    },
    [fetchQuizSessions]
  );

  return {
    quizSessions,
    totalRow,
    deleteOpen,
    resetKey,
    requestSnapshot,
    handleJoin,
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
