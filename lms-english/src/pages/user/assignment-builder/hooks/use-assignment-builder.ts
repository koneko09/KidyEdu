import { useCallback, useEffect, useMemo, useState } from 'react';
import { Form } from 'antd';
import { useNavigate, useParams } from 'react-router-dom';
import { ENDPOINTS } from '@/api/endpoint';
import { commonService, notificationService, questionService } from '@/api/service';
import { useAuthStore } from '@/lib/store/auth';
import type { PaginationRequest } from '@/lib/types';
import { convertToFormData } from '@/lib/utils/common';
import { CommonStatus } from '@/lib/enums/status';
import { QuestionType } from '@/lib/enums/question';
import { QuizSessionMode } from '@/lib/enums/quiz';

const ASSIGNMENT_MARKER = '[ASSIGNMENT]';

export const useAssignmentBuilder = () => {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const { classId, assignmentId } = useParams();
  const isCreate = assignmentId === 'new' || !assignmentId;
  const currentUser = useAuthStore((state) => state.currentUser);
  const currentUserId = currentUser?.id;

  const [questions, setQuestions] = useState<any[]>([]);
  const [questionTotalRow, setQuestionTotalRow] = useState(0);
  const [questionRequest, setQuestionRequest] = useState<PaginationRequest>({
    pageIndex: 1,
    pageSize: 20,
    filters: undefined,
    orderByColumn: 'CreatedDate',
    orderByType: 'DESC',
  });

  const [selectedQuestions, setSelectedQuestions] = useState<any[]>([]);
  const selectedQuestionIds = useMemo(
    () => selectedQuestions.map((item) => item.questionId).filter(Boolean),
    [selectedQuestions]
  );

  const fetchQuestions = useCallback(async () => {
    if (!currentUserId) return;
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
    setQuestions(data?.list || []);
    setQuestionTotalRow(data?.totalRow || 0);
  }, [currentUserId, questionRequest]);

  useEffect(() => {
    const run = async () => {
      try {
        await fetchQuestions();
      } catch (error: any) {
        notificationService.error('Không thể tải danh sách câu hỏi', error?.message);
      }
    };
    void run();
  }, [fetchQuestions]);

  useEffect(() => {
    const loadAssignmentDetail = async () => {
      if (isCreate || !assignmentId) return;
      try {
        const res = await commonService.getById(ENDPOINTS.API_QUIZ_SESSION, assignmentId);
        const data: any = res?.data?.data || res?.data;
        if (!data) return;
        const cleanedDescription = String(data?.description || '').replace(ASSIGNMENT_MARKER, '').trim();
        form.setFieldsValue({
          title: data?.title,
          description: cleanedDescription,
        });
        setSelectedQuestions(Array.isArray(data?.questions) ? data.questions : []);
      } catch (error: any) {
        notificationService.error(error?.response?.data?.message || 'Không tải được chi tiết bài tập');
      }
    };
    void loadAssignmentDetail();
  }, [assignmentId, form, isCreate]);

  const toggleQuestion = useCallback((question: any, checked: boolean) => {
    if (checked) {
      setSelectedQuestions((prev: any[]) => [
        ...prev,
        {
          questionId: question.id,
          content: question.content,
          timeLimitSec: 20,
          basePoint: 1000,
          type: question.type,
          difficulty: question.difficulty,
          orderNumber: prev.length + 1,
        },
      ]);
      return;
    }

    setSelectedQuestions((prev: any[]) => prev.filter((item) => item.questionId !== question.id));
  }, []);

  const handleUpdateQuestion = useCallback((updated: any) => {
    setSelectedQuestions((prev: any[]) =>
      prev.map((item) => (item.questionId === updated.questionId ? { ...item, ...updated } : item))
    );
  }, []);

  const handleQuestionSearch = useCallback((request: PaginationRequest) => {
    setQuestionRequest((prev: any) => ({
      ...prev,
      pageIndex: 1,
      filters: request.filters,
    }));
  }, []);

  const handleQuestionPageChange = useCallback((page: number, size: number) => {
    setQuestionRequest((prev: any) => ({
      ...prev,
      pageIndex: page,
      pageSize: size,
    }));
  }, []);

  const handleSave = useCallback(async () => {
    if (!classId) {
      notificationService.error('Không tìm thấy lớp học');
      return;
    }

    try {
      const values = await form.validateFields();
      const payload = {
        ...values,
        classId,
        mode: QuizSessionMode.PRACTICE,
        questions: selectedQuestions,
        description: `${ASSIGNMENT_MARKER} ${values.description || ''}`.trim(),
      };
      const response = isCreate
        ? await commonService.create(ENDPOINTS.API_QUIZ_SESSION, payload)
        : await commonService.update(ENDPOINTS.API_QUIZ_SESSION, assignmentId!, payload);
      if (response.data?.isSuccess === false) {
        notificationService.error(response.data?.message || `${isCreate ? 'Tạo' : 'Cập nhật'} bài tập thất bại`);
        return;
      }
      notificationService.success(`${isCreate ? 'Tạo' : 'Cập nhật'} bài tập thành công`);
      navigate(`/user/classes/${classId}?tab=assignments`);
    } catch (error: any) {
      if (error?.errorFields) return;
      notificationService.error('Không thể lưu bài tập', error?.message);
    }
  }, [assignmentId, classId, form, isCreate, navigate, selectedQuestions]);

  const addEssayQuestion = useCallback(
    async (input: { content: string; explanation?: string; difficulty?: number }) => {
      const payload = convertToFormData({
        content: input.content,
        explanation: input.explanation || '',
        type: QuestionType.SHORT_ANSWER,
        difficulty: input.difficulty ?? 0,
        status: CommonStatus.ACTIVE,
        isPublic: false,
      });
      payload.append('answers[0].content', 'sample');
      payload.append('answers[0].isCorrect', 'true');

      const response = await questionService.create(ENDPOINTS.API_QUESTION, payload);
      if (response.data?.isSuccess === false) {
        throw new Error(response.data?.message || 'Không thể tạo câu hỏi tự luận');
      }
      const created = response.data?.data || response.data;
      if (!created?.id) {
        throw new Error('Không nhận được ID câu hỏi vừa tạo');
      }

      setSelectedQuestions((prev: any[]) => [
        ...prev,
        {
          questionId: created.id,
          content: created.content ?? input.content,
          timeLimitSec: 60,
          basePoint: 1000,
          type: created.type ?? QuestionType.SHORT_ANSWER,
          difficulty: created.difficulty ?? input.difficulty ?? 0,
          orderNumber: prev.length + 1,
        },
      ]);
      await fetchQuestions();
      return created;
    },
    [fetchQuestions]
  );

  const backUrl = `/user/classes/${classId}?tab=assignments`;

  return {
    form,
    isView: false,
    isCreate,
    backUrl,
    questions,
    questionTotalRow,
    questionRequest,
    selectedQuestions,
    selectedQuestionIds,
    handleSave,
    toggleQuestion,
    handleUpdateQuestion,
    handleQuestionSearch,
    handleQuestionPageChange,
    addEssayQuestion,
  };
};

