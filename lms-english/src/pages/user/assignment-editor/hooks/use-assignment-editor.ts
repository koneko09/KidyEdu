import { useCallback, useMemo } from 'react';
import { Form } from 'antd';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ENDPOINTS } from '@/api/endpoint';
import { commonService, notificationService } from '@/api/service';
import { useAuthStore } from '@/lib/store/auth';
import type { PaginationRequest } from '@/lib/types';
import { buildAssignmentPayload } from '../utils';
import { useAssignmentEditorData } from './use-assignment-editor-data';

export const useAssignmentEditor = () => {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { classId, assignmentId } = useParams();

  const currentUser = useAuthStore((state) => state.currentUser);
  const currentUserId = currentUser?.id;

  const isCreate = assignmentId === 'new';
  const isView = searchParams.get('mode') === 'view';

  const assignmentType = Form.useWatch('type', form);
  const {
    selectedQuestions,
    setSelectedQuestions,
    existingSettingId,
    questions,
    questionTotalRow,
    questionRequest,
    setQuestionRequest,
  } = useAssignmentEditorData({
    form,
    classId,
    assignmentId,
    isCreate,
    currentUserId,
    assignmentType,
  });

  const selectedQuestionIds = useMemo(
    () => selectedQuestions.map((item) => item.id).filter(Boolean),
    [selectedQuestions]
  );

  const toggleQuestion = useCallback(
    (question: any, checked: boolean) => {
      if (checked) {
        setSelectedQuestions((prev: any[]) => [
          ...prev,
          { id: question.id, content: question.content },
        ]);
        return;
      }

      setSelectedQuestions((prev: any[]) => prev.filter((item) => item.id !== question.id));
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

  const handleFormValuesChange = useCallback(
    (changedValues: Record<string, any>) => {
      if (!Object.prototype.hasOwnProperty.call(changedValues, 'type')) return;

      setQuestionRequest((prev: any) => ({
        ...prev,
        pageIndex: 1,
      }));
    },
    [setQuestionRequest]
  );

  const handleSave = useCallback(async () => {
    if (!classId) {
      notificationService.error('Không tìm thấy lớp học');
      return;
    }

    try {
      const values = await form.validateFields();
      const payload = buildAssignmentPayload({
        classId,
        values,
        selectedQuestions,
        existingSettingId,
        assignmentId,
        isCreate,
      });

      if (isCreate) {
        const response = await commonService.create(ENDPOINTS.API_ASSIGNMENT, payload);
        if (response.data?.isSuccess === false) {
          notificationService.error(response.data?.message || 'Tạo bài tập thất bại');
          return;
        }
        notificationService.success('Tạo bài tập thành công');
      } else {
        const response = await commonService.update(
          ENDPOINTS.API_ASSIGNMENT,
          assignmentId!,
          payload
        );
        if (response.data?.isSuccess === false) {
          notificationService.error(response.data?.message || 'Cập nhật bài tập thất bại');
          return;
        }
        notificationService.success('Cập nhật bài tập thành công');
      }

      navigate(`/user/classes/${classId}?tab=assignments`);
    } catch (error: any) {
      if (error?.errorFields) return;
      notificationService.error('Không thể lưu bài tập', error?.message);
    }
  }, [assignmentId, classId, existingSettingId, form, isCreate, navigate, selectedQuestions]);

  const backUrl = `/user/classes/${classId}?tab=assignments`;

  return {
    form,
    isView,
    isCreate,
    backUrl,
    questions,
    questionTotalRow,
    questionRequest,
    selectedQuestions,
    selectedQuestionIds,
    handleSave,
    toggleQuestion,
    handleQuestionSearch,
    handleQuestionPageChange,
    handleFormValuesChange,
  };
};
