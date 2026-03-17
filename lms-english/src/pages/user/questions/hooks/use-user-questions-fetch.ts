import { useCallback, useEffect, useRef, useState } from 'react';

import { ENDPOINTS } from '@/api/endpoint';
import { questionService, notificationService } from '@/api/service';
import { FilterOperator, FilterType } from '@/lib/enums/filter';
import { useAuthStore } from '@/lib/store/auth';

export function useUserQuestionsFetch() {
  const [questions, setQuestions] = useState<any[]>([]);
  const [totalRow, setTotalRow] = useState(0);
  const [resetKey, setResetKey] = useState(0);

  const currentUser = useAuthStore((state) => state.currentUser);
  const currentRequestRef = useRef<any>({
    pageIndex: 1,
    pageSize: 20,
  });
  const [requestSnapshot, setRequestSnapshot] = useState<any>({
    pageIndex: 1,
    pageSize: 20,
  });
  const lastFetchedUserIdRef = useRef<string | null>(null);

  const fetchQuestions = useCallback(
    async (nextRequest: any) => {
      try {
        currentRequestRef.current = nextRequest;
        setRequestSnapshot(nextRequest);

        const filterDefault: any = {
          filterFields: ['CreatedBy'],
          value: currentUser?.id,
          condition: FilterOperator.EQUALS,
          filterType: FilterType.INPUT,
        };

        const response = await questionService.getList(ENDPOINTS.API_QUESTION, {
          ...nextRequest,
          filters: nextRequest.filters
            ? JSON.stringify([...nextRequest.filters, filterDefault])
            : JSON.stringify([filterDefault]),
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
    [currentUser]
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
