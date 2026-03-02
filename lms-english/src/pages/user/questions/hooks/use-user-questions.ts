import { useUserQuestionsFetch } from './use-user-questions-fetch';
import { useUserQuestionsCrud } from './use-user-questions-crud';

export function useUserQuestions() {
  const {
    questions,
    totalRow,
    resetKey,
    requestSnapshot,
    currentRequestRef,
    fetchQuestions,
    handleSearch,
    handleReset,
    handlePageChange,
  } = useUserQuestionsFetch();

  const {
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
  } = useUserQuestionsCrud({
    fetchQuestions,
    currentRequestRef,
  });

  return {
    questions,
    totalRow,
    modalOpen,
    modalMode,
    selectedQuestion,
    deleteOpen,
    deleteId,
    resetKey,
    requestSnapshot,
    openCreateModal,
    openEditModal,
    openViewModal,
    handleSubmit,
    handleDelete,
    handleConfirmDelete,
    handleSearch,
    handleReset,
    handlePageChange,
    setModalOpen,
    setSelectedQuestion,
    setDeleteOpen,
    setDeleteId,
  };
}
