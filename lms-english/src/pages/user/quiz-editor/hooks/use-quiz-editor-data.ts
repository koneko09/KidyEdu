import { useCallback, useEffect, useState } from 'react';

import { ENDPOINTS } from '@/api/endpoint';
import { commonService, questionService, notificationService } from '@/api/service';

import type { PaginationRequest } from '@/lib/types';
import dayjs from 'dayjs';

export const useQuizEditorData = ({ form, classId, quizId, isCreate, currentUserId }: any) => {
  const [selectedQuestions, setSelectedQuestions] = useState<any[]>([]);

  const [questions, setQuestions] = useState<any[]>([]);
  const [questionTotalRow, setQuestionTotalRow] = useState(0);
  const [questionRequest, setQuestionRequest] = useState<PaginationRequest>({
    pageIndex: 1,
    pageSize: 20,
    filters: undefined,
    orderByColumn: 'CreatedDate',
    orderByType: 'DESC',
  });

  const fetchQuestions = useCallback(async () => {
    if (!currentUserId) {
      return;
    }

    const response = await questionService.getList(ENDPOINTS.API_QUESTION, {
      ...questionRequest,
      filters: questionRequest.filters?.length
        ? JSON.stringify(questionRequest.filters)
        : undefined,
    });

    if (response.data?.isSuccess === false) {
      throw new Error(response.data?.message || 'Không thể tải danh sách câu hỏi');
    }

    const data = response.data?.data || response.data;
    const list = data?.list || [];
    // Sắp xếp theo mức độ khó: Cơ bản (0) -> Trung bình (1) -> Nâng cao (2)
    const sorted = [...list].sort((a: any, b: any) => {
      const diffA = a.difficulty ?? 0;
      const diffB = b.difficulty ?? 0;
      return diffA - diffB;
    });
    setQuestions(sorted);
    setQuestionTotalRow(data?.totalRow || 0);
  }, [currentUserId, questionRequest]);

  const fetchQuizSessionDetail = useCallback(async () => {
    if (isCreate || !quizId) {
      return;
    }

    const response = await commonService.getById(ENDPOINTS.API_QUIZ_SESSION, quizId);
    const data = response.data?.data || response.data;

    form.setFieldsValue({
      ...data,
      scheduledStartAt: data?.scheduledStartAt ? dayjs(data.scheduledStartAt) : undefined,
      lobbyOpenAt: data?.lobbyOpenAt ? dayjs(data.lobbyOpenAt) : undefined,
      joinCloseAt: data?.joinCloseAt ? dayjs(data.joinCloseAt) : undefined,
    });

    setSelectedQuestions(data?.questions || []);
  }, [quizId, form, isCreate]);

  useEffect(() => {
    const loadData = async () => {
      if (!classId) {
        return;
      }

      try {
        await fetchQuizSessionDetail();
      } catch (error: any) {
        notificationService.error('Không thể tải chi tiết quiz', error?.message);
      }
    };

    loadData();
  }, [classId, fetchQuizSessionDetail]);

  useEffect(() => {
    const loadQuestions = async () => {
      try {
        await fetchQuestions();
      } catch (error: any) {
        notificationService.error('Không thể tải danh sách câu hỏi', error?.message);
      }
    };

    loadQuestions();
  }, [fetchQuestions]);

  return {
    selectedQuestions,
    setSelectedQuestions,
    questions,
    questionTotalRow,
    questionRequest,
    setQuestionRequest,
    fetchQuestions,
  };
};
