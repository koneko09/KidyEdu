import { useCallback, useEffect, useState } from 'react';

import { ENDPOINTS } from '@/api/endpoint';
import { commonService, questionService, notificationService } from '@/api/service';

import type { PaginationRequest } from '@/lib/types';
import { FilterOperator, FilterType } from '@/lib/enums';
import dayjs from 'dayjs';

export const useQuizEditorData = ({ form, classId, quizId, isCreate, currentUserId }: any) => {
  const [selectedQuestions, setSelectedQuestions] = useState<any[]>([]);

  const [questions, setQuestions] = useState<any[]>([]);
  const [questionTotalRow, setQuestionTotalRow] = useState(0);
  const [questionRequest, setQuestionRequest] = useState<PaginationRequest>({
    pageIndex: 1,
    pageSize: 20,
    filters: [
      {
        filterFields: ['CreatedBy'],
        value: currentUserId,
        condition: FilterOperator.EQUALS,
        filterType: FilterType.INPUT,
      },
      {
        filterFields: ['IsPublic'],
        value: true,
        condition: FilterOperator.EQUALS,
        filterType: FilterType.CHECKBOX,
      },
    ],
  });

  const fetchQuestions = useCallback(async () => {
    if (!currentUserId) {
      return;
    }

    const response = await questionService.getList(ENDPOINTS.API_QUESTION, {
      ...questionRequest,
      filters: JSON.stringify(questionRequest.filters || []),
    });

    if (response.data?.isSuccess === false) {
      throw new Error(response.data?.message || 'Không thể tải danh sách câu hỏi');
    }

    const data = response.data?.data || response.data;
    setQuestions(data?.list || []);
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
  };
};
