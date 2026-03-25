import { useCallback, useMemo } from 'react';
import { Form } from 'antd';
import { useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ENDPOINTS } from '@/api/endpoint';
import { commonService, notificationService } from '@/api/service';
import { useAuthStore } from '@/lib/store/auth';
import type { PaginationRequest } from '@/lib/types';
import { useQuizEditorData } from './use-quiz-editor-data';

export const useQuizEditor = () => {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const { classId, quizId } = useParams();

  const currentUser = useAuthStore((state) => state.currentUser);
  const currentUserId = currentUser?.id;

  const isAssignmentRoute = /\/assignments\/new$/.test(location.pathname);
  const isCreate = isAssignmentRoute || quizId === 'new';
  const isView = searchParams.get('mode') === 'view';
  const tabKey = searchParams.get('tab');
  const isAssignmentBuilder = isAssignmentRoute || tabKey === 'grades' || tabKey === 'assignments';

  const {
    selectedQuestions,
    setSelectedQuestions,
    questions,
    questionTotalRow,
    questionRequest,
    setQuestionRequest,
    fetchQuestions,
  } = useQuizEditorData({
    form,
    classId,
    quizId,
    isCreate,
    currentUserId,
  });

  const selectedQuestionIds = useMemo(
    () => selectedQuestions.map((item) => item.questionId).filter(Boolean),
    [selectedQuestions]
  );

  const toggleQuestion = useCallback(
    (question: any, checked: boolean) => {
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
    },
    [setSelectedQuestions]
  );

  const handleUpdateQuestion = useCallback(
    (updated: any) => {
      setSelectedQuestions((prev: any[]) =>
        prev.map((item) =>
          item.questionId === updated.questionId ? { ...item, ...updated } : item
        )
      );
    },
    [setSelectedQuestions]
  );

  const handleQuestionSearch = useCallback(
    (request: PaginationRequest) => {
      setQuestionRequest((prev: any) => ({
        ...prev,
        pageIndex: 1,
        filters: request.filters,
      }));
    },
    [setQuestionRequest]
  );

  const handleQuestionPageChange = useCallback(
    (page: number, size: number) => {
      setQuestionRequest((prev: any) => ({
        ...prev,
        pageIndex: page,
        pageSize: size,
      }));
    },
    [setQuestionRequest]
  );

  const handleFormValuesChange = useCallback(() => {
    setQuestionRequest((prev: any) => ({ ...prev, pageIndex: 1 }));
  }, [setQuestionRequest]);

  const handleSave = useCallback(async () => {
    if (!classId) {
      notificationService.error('Không tìm thấy lớp học');
      return;
    }

    try {
      const values = await form.validateFields();
      const payload = { ...values, classId, questions: selectedQuestions };

      if (isCreate) {
        const response = await commonService.create(ENDPOINTS.API_QUIZ_SESSION, payload);
        if (response.data?.isSuccess === false) {
          notificationService.error(response.data?.message || 'Tạo bài tập thất bại');
          return;
        }
        notificationService.success('Tạo bài tập thành công');
      } else {
        const response = await commonService.update(ENDPOINTS.API_QUIZ_SESSION, quizId!, payload);
        if (response.data?.isSuccess === false) {
          notificationService.error(response.data?.message || 'Cập nhật bài tập thất bại');
          return;
        }
        notificationService.success('Cập nhật bài tập thành công');
      }

      navigate(`/user/classes/${classId}?tab=${isAssignmentBuilder ? 'assignments' : 'quiz'}`);
    } catch (error: any) {
      if (error?.errorFields) return;
      notificationService.error('Không thể lưu bài tập', error?.message);
    }
  }, [quizId, classId, form, isCreate, navigate, selectedQuestions, isAssignmentBuilder]);

  const backUrl = `/user/classes/${classId}?tab=${isAssignmentBuilder ? 'assignments' : 'quiz'}`;

  return {
    form,
    isView,
    isCreate,
    backUrl,
    isAssignmentBuilder,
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
    handleFormValuesChange,
  };
};
