import { useState } from 'react';

import { ENDPOINTS } from '@/api/endpoint';
import { questionService, notificationService } from '@/api/service';
import { convertToFormData } from '@/lib/utils/common';

/**
 * Builds FormData when the payload contains media files,
 * otherwise returns the plain JSON payload.
 */
function buildQuestionPayload(payload: any): FormData | Record<string, any> {
  const {
    imageFile,
    audioFile,
    videoFile,
    removeImageFile,
    removeAudioFile,
    removeVideoFile,
    answers,
    ...rest
  } = payload;

  const formData = convertToFormData({ ...rest, answers }, (key, value, fd) => {
    if (key === 'answers') {
      (value || []).forEach((answer: any, index: number) => {
        fd.append(`answers[${index}].content`, String(answer.content ?? ''));
        fd.append(`answers[${index}].isCorrect`, String(answer.isCorrect ?? false));
      });
      return true;
    }
    return false;
  });

  if (imageFile) formData.append('imageFile', imageFile);
  else if (removeImageFile) formData.append('removeImageFile', 'true');

  if (audioFile) formData.append('audioFile', audioFile);
  else if (removeAudioFile) formData.append('removeAudioFile', 'true');

  if (videoFile) formData.append('videoFile', videoFile);
  else if (removeVideoFile) formData.append('removeVideoFile', 'true');

  return formData;
}

export function useUserQuestionsCrud({ fetchQuestions, currentRequestRef }: any) {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<any>('create');
  const [selectedQuestion, setSelectedQuestion] = useState<any | null>(null);

  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const openCreateModal = () => {
    setModalMode('create');
    setSelectedQuestion(null);
    setModalOpen(true);
  };

  const openEditModal = async (record: any) => {
    if (!record?.id) {
      notificationService.error('Không tìm thấy ID câu hỏi');
      return;
    }

    try {
      const response = await questionService.getById(ENDPOINTS.API_QUESTION, record.id);
      const data = response.data?.data || response.data;
      setSelectedQuestion(data);
      setModalMode('edit');
      setModalOpen(true);
    } catch (error: any) {
      notificationService.error('Không thể tải chi tiết câu hỏi', error?.message);
    }
  };

  const openViewModal = async (record: any) => {
    if (!record?.id) {
      notificationService.error('Không tìm thấy ID câu hỏi');
      return;
    }

    try {
      const response = await questionService.getById(ENDPOINTS.API_QUESTION, record.id);
      const data = response.data?.data || response.data;
      setSelectedQuestion(data);
      setModalMode('view');
      setModalOpen(true);
    } catch (error: any) {
      notificationService.error('Không thể tải chi tiết câu hỏi', error?.message);
    }
  };

  const handleSubmit = async (payload: any) => {
    try {
      const body = buildQuestionPayload(payload);
      if (modalMode === 'edit' && selectedQuestion?.id) {
        const response = await questionService.update(
          ENDPOINTS.API_QUESTION,
          selectedQuestion.id,
          body
        );
        if (response.data?.isSuccess === false) {
          notificationService.error(response.data?.message || 'Cập nhật câu hỏi thất bại');
          return;
        }
        notificationService.success('Cập nhật câu hỏi thành công');
      } else {
        const response = await questionService.create(ENDPOINTS.API_QUESTION, body);
        if (response.data?.isSuccess === false) {
          notificationService.error(response.data?.message || 'Thêm mới câu hỏi thất bại');
          return;
        }
        notificationService.success('Thêm mới câu hỏi thành công');
      }

      setModalOpen(false);
      setSelectedQuestion(null);
      fetchQuestions(currentRequestRef.current);
    } catch (error: any) {
      notificationService.error('Có lỗi khi lưu câu hỏi', error?.message);
    }
  };

  const handleDelete = (id: string) => {
    setDeleteId(id);
    setDeleteOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!deleteId) {
      notificationService.error('Không tìm thấy ID câu hỏi');
      return;
    }

    try {
      const response = await questionService.delete(ENDPOINTS.API_QUESTION, deleteId);
      if (response.data?.isSuccess === false) {
        notificationService.error(response.data?.message || 'Xóa câu hỏi thất bại');
        return;
      }

      notificationService.success('Xóa câu hỏi thành công');
      setDeleteOpen(false);
      setDeleteId(null);
      fetchQuestions(currentRequestRef.current);
    } catch (error: any) {
      notificationService.error('Có lỗi khi xóa câu hỏi', error?.message);
    }
  };

  return {
    modalOpen,
    modalMode,
    selectedQuestion,
    deleteOpen,
    deleteId,
    openCreateModal,
    openEditModal,
    openViewModal,
    handleSubmit,
    handleDelete,
    handleConfirmDelete,
    setModalOpen,
    setSelectedQuestion,
    setDeleteOpen,
    setDeleteId,
  };
}
