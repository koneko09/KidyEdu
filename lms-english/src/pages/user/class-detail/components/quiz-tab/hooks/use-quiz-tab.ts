import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { ENDPOINTS, HUB_ENDPOINTS } from '@/api/endpoint';
import { commonService, notificationService } from '@/api/service';
import { realtimeQuizService } from '@/api/service/realtime-quiz';
import { buildHubUrl, signalRHub } from '@/api/service/hub';
import { FilterOperator, FilterType } from '@/lib/enums/filter';
import { QuizSessionStatus } from '@/lib/enums/status';

const ASSIGNMENT_MARKER = '[ASSIGNMENT]';

export const useQuizTab = ({ classId, canManage }: { classId?: string; canManage?: boolean }) => {
  const navigate = useNavigate();

  const [quizSessions, setQuizSessions] = useState<any[]>([]);
  const [totalRow, setTotalRow] = useState(0);
  const [completedSessionIds, setCompletedSessionIds] = useState<Set<string>>(new Set());
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [resetKey, setResetKey] = useState(0);

  const currentRequestRef = useRef<any>({
    pageIndex: 1,
    pageSize: 20,
    orderByColumn: 'CreatedDate',
    orderByType: 'DESC',
  });
  const [requestSnapshot, setRequestSnapshot] = useState<any>({
    pageIndex: 1,
    pageSize: 20,
    orderByColumn: 'CreatedDate',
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
        const allSessions = data?.list || [];
        const pureQuizSessions = allSessions.filter(
          (item: any) => !String(item?.description || '').includes(ASSIGNMENT_MARKER)
        );
        const sorted = [...pureQuizSessions].sort((a, b) => {
          const dateA = new Date(a?.createdDate ?? a?.CreatedDate ?? 0).getTime();
          const dateB = new Date(b?.createdDate ?? b?.CreatedDate ?? 0).getTime();
          return dateB - dateA;
        });
        setQuizSessions(sorted);
        setTotalRow(pureQuizSessions.length);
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

  // Học sinh: kiểm tra quiz đã làm xong (có kết quả để xem)
  useEffect(() => {
    if (canManage || quizSessions.length === 0) return;
    const endedIds = quizSessions
      .filter((s: any) => s?.status === QuizSessionStatus.Ended && s?.id)
      .map((s: any) => String(s.id));
    if (endedIds.length === 0) {
      setCompletedSessionIds(new Set());
      return;
    }
    const checkCompleted = async () => {
      const completed = new Set<string>();
      await Promise.all(
        endedIds.map(async (id: string) => {
          try {
            const res = await realtimeQuizService.getMyQuizResults(id);
            const raw: any = res?.data;
            const view = raw?.data ?? raw;
            if (view?.totalQuestions != null) completed.add(id);
          } catch {
            /* chưa làm hoặc chưa có kết quả */
          }
        })
      );
      setCompletedSessionIds(completed);
    };
    void checkCompleted();
  }, [canManage, quizSessions]);

  const handleViewMyResults = (record: any) => {
    if (!record?.id) return;
    navigate(`/user/quiz-results/${record.id}`);
  };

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

  const handleStart = (record: any) => {
    if (!record?.id) return;
    navigate(`/user/quiz-host?sessionId=${record.id}&classId=${classId}`);
  };

  const handleOpenLobby = async (record: any) => {
    if (!record?.id) return;
    try {
      await realtimeQuizService.openLobbySession(record.id);
      navigate(`/user/quiz-host?sessionId=${record.id}&classId=${classId}`);
    } catch (error: any) {
      notificationService.error(
        error?.response?.data?.message || 'Không thể mở phòng chờ.'
      );
    }
  };

  const [statsOpen, setStatsOpen] = useState(false);
  const [statsSessionId, setStatsSessionId] = useState<string | null>(null);
  const [statsSessionTitle, setStatsSessionTitle] = useState<string>('');

  const handleViewStats = (record: any) => {
    if (!record?.id) return;
    setStatsSessionId(record.id);
    setStatsSessionTitle(record.title || 'Quiz');
    setStatsOpen(true);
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
    completedSessionIds,
    deleteOpen,
    resetKey,
    requestSnapshot,
    statsOpen,
    statsSessionId,
    statsSessionTitle,
    handleJoin,
    handleStart,
    handleOpenLobby,
    handleViewStats,
    handleViewMyResults,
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
    setStatsOpen,
  };
};
