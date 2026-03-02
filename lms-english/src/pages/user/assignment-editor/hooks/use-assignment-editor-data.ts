import { useCallback, useEffect, useState } from 'react';

import { ENDPOINTS } from '@/api/endpoint';
import { commonService, notificationService } from '@/api/service';

import {
  createBaseQuestionFilters,
  createQuestionTypeFilter,
  mapAssignmentToFormValues,
  mapSelectedQuestions,
  sortAssignmentQuestions,
} from '../utils';

export const useAssignmentEditorData = ({
  form,
  classId,
  assignmentId,
  isCreate,
  currentUserId,
  assignmentType,
}: any) => {
  const [selectedQuestions, setSelectedQuestions] = useState<any[]>([]);
  const [existingSettingId, setExistingSettingId] = useState<string | undefined>(undefined);

  const [questions, setQuestions] = useState<any[]>([]);
  const [questionTotalRow, setQuestionTotalRow] = useState(0);
  const [questionRequest, setQuestionRequest] = useState<any>({
    pageIndex: 1,
    pageSize: 20,
  });

  const fetchQuestions = useCallback(async () => {
    if (!currentUserId) {
      return;
    }

    const baseFilters = createBaseQuestionFilters(currentUserId);
    const questionTypeFilter = createQuestionTypeFilter(assignmentType);

    const response = await commonService.getList(ENDPOINTS.API_QUESTION, {
      ...questionRequest,
      filters: JSON.stringify([
        ...(questionRequest.filters || []),
        ...baseFilters,
        questionTypeFilter,
      ]),
    });

    if (response.data?.isSuccess === false) {
      throw new Error(response.data?.message || 'Không thể tải danh sách câu hỏi');
    }

    const data = response.data?.data || response.data;
    setQuestions(data?.list || []);
    setQuestionTotalRow(data?.totalRow || 0);
  }, [assignmentType, currentUserId, questionRequest]);

  const fetchAssignmentDetail = useCallback(async () => {
    if (isCreate || !assignmentId) {
      return;
    }

    const response = await commonService.getById(ENDPOINTS.API_ASSIGNMENT, assignmentId);
    const data = response.data?.data || response.data;

    form.setFieldsValue(mapAssignmentToFormValues(data));
    setExistingSettingId(data?.assignmentSettings?.[0]?.id);

    const assignmentQuestions = sortAssignmentQuestions(data?.assignmentQuestions || []);
    if (assignmentQuestions.length === 0) {
      setSelectedQuestions([]);
      return;
    }

    const questionDetailResponses: any[] = await Promise.all(
      assignmentQuestions.map((item: any) =>
        commonService.getById(ENDPOINTS.API_QUESTION, item.questionId).then((res) => ({
          assignmentQuestionId: item.id,
          orderNumber: item.orderNumber,
          detail: res.data?.data || res.data,
        }))
      )
    );

    setSelectedQuestions(mapSelectedQuestions(questionDetailResponses));
  }, [assignmentId, form, isCreate]);

  useEffect(() => {
    const loadData = async () => {
      if (!classId) {
        return;
      }

      try {
        await fetchAssignmentDetail();
      } catch (error: any) {
        notificationService.error('Không thể tải chi tiết bài tập', error?.message);
      }
    };

    loadData();
  }, [classId, fetchAssignmentDetail]);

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
    existingSettingId,
    questions,
    questionTotalRow,
    questionRequest,
    setQuestionRequest,
  };
};
