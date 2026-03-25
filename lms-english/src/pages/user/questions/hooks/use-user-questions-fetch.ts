import { useCallback, useEffect, useRef, useState } from 'react';

import { ENDPOINTS } from '@/api/endpoint';
import { questionService, notificationService } from '@/api/service';
import { useAuthStore } from '@/lib/store/auth';

export function useUserQuestionsFetch() {
  const [questions, setQuestions] = useState<any[]>([]);
  const [totalRow, setTotalRow] = useState(0);
  const [resetKey, setResetKey] = useState(0);

  const currentUser = useAuthStore((state) => state.currentUser);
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
  const lastFetchedUserIdRef = useRef<string | null>(null);

  const fetchQuestions = useCallback(
    async (nextRequest: any) => {
      try {
        currentRequestRef.current = nextRequest;
        setRequestSnapshot(nextRequest);

        // Phạm vi câu hỏi do backend xử lý (câu của bạn + câu công khai); không lọc CreatedBy ở client.
        const response = await questionService.getList(ENDPOINTS.API_QUESTION, {
          ...nextRequest,
          filters: nextRequest.filters?.length
            ? JSON.stringify(nextRequest.filters)
            : undefined,
        });

        if (response.data?.isSuccess === false) {
          notificationService.error(response.data?.message || 'Lấy danh sách câu hỏi thất bại');
          setQuestions([]);
          setTotalRow(0);
          return;
        }

        const data = response.data?.data || response.data;
        setQuestions(data?.list || []);
        setTotalRow(data?.totalRow || 0);
      } catch (error: any) {
        notificationService.error('Lỗi khi tải danh sách câu hỏi', error?.message);
        setQuestions([]);
        setTotalRow(0);
      }
    },
    []
  );

  useEffect(() => {
    if (!currentUser?.id) return;
    if (lastFetchedUserIdRef.current === currentUser.id) return;

    lastFetchedUserIdRef.current = currentUser.id;
    fetchQuestions(currentRequestRef.current);
  }, [currentUser?.id, fetchQuestions]);

  const handleSearch = useCallback(
    (searchRequest: any) => {
      const nextRequest: any = {
        ...currentRequestRef.current,
        ...searchRequest,
        pageIndex: 1,
      };

      fetchQuestions(nextRequest);
    },
    [fetchQuestions]
  );

  const handleReset = useCallback(() => {
    setResetKey((prev) => prev + 1);

    const nextRequest: any = {
      ...currentRequestRef.current,
      filters: undefined,
      pageIndex: 1,
    };

    fetchQuestions(nextRequest);
  }, [fetchQuestions]);

  const handlePageChange = useCallback(
    (page: number, pageSize: number) => {
      const nextRequest: any = {
        ...currentRequestRef.current,
        pageIndex: page,
        pageSize,
      };

      fetchQuestions(nextRequest);
    },
    [fetchQuestions]
  );

  return {
    questions,
    totalRow,
    resetKey,
    requestSnapshot,
    currentRequestRef,
    fetchQuestions,
    handleSearch,
    handleReset,
    handlePageChange,
  };
}
