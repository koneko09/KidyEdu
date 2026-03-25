import { useMemo } from 'react';
import { useAuthStore } from '@/lib/store/auth';
import { ConfirmModal } from '@/components/confirm-modal';
import { QuestionFormModal } from './components/question-form-modal';
import { QuestionsToolbar } from './components/questions-toolbar';
import { QuestionsContent } from './components/questions-content';
import { useUserQuestions } from './hooks/use-user-questions';
import { buildQuestionCollapseItems, groupQuestionsByDifficulty } from './utils';

export const UserQuestionsPage = () => {
  const currentUser = useAuthStore((state) => state.currentUser);
  const currentUserId = currentUser?.id;

  const {
    questions,
    totalRow,
    modalOpen,
    modalMode,
    selectedQuestion,
    deleteOpen,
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
  } = useUserQuestions();

  const groupedCollapseSections = useMemo(() => {
    const baseStartIndex =
      ((requestSnapshot.pageIndex || 1) - 1) * (requestSnapshot.pageSize || 20) + 1;
    const grouped = groupQuestionsByDifficulty(questions);
    let currentStart = baseStartIndex;

    return grouped.map((group) => {
      const items = buildQuestionCollapseItems(
        group.items,
        currentStart,
        openViewModal,
        openEditModal,
        handleDelete
      );

      currentStart += group.items.length;

      return {
        key: String(group.difficulty),
        title: group.meta?.text || 'Khác',
        color: group.meta?.color || 'default',
        count: group.items.length,
        items,
      };
    });
  }, [
    questions,
    requestSnapshot.pageIndex,
    requestSnapshot.pageSize,
    openViewModal,
    openEditModal,
    handleDelete,
    currentUserId,
  ]);

  return (
    <div className="p-6 bg-white rounded space-y-6">
      <h1 className="text-2xl font-bold">Quản lý câu hỏi</h1>

      <QuestionsToolbar
        handleSearch={handleSearch}
        resetKey={resetKey}
        requestSnapshot={requestSnapshot}
        handleReset={handleReset}
        openCreateModal={openCreateModal}
      />

      <QuestionsContent
        questions={questions}
        groupedCollapseSections={groupedCollapseSections}
        requestSnapshot={requestSnapshot}
        totalRow={totalRow}
        handlePageChange={handlePageChange}
      />

      <QuestionFormModal
        open={modalOpen}
        mode={modalMode}
        question={selectedQuestion}
        onCancel={() => {
          setModalOpen(false);
          setSelectedQuestion(null);
        }}
        onSubmit={handleSubmit}
      />

      <ConfirmModal
        open={deleteOpen}
        onConfirm={handleConfirmDelete}
        onCancel={() => {
          setDeleteOpen(false);
          setDeleteId(null);
        }}
        title="Xác nhận xóa"
        content={
          <>
            <p>
              Bạn có chắc chắn muốn xóa <strong>câu hỏi</strong> này không?
            </p>
            <p style={{ color: '#999' }}>Hành động này không thể hoàn tác.</p>
          </>
        }
        okText="Xóa"
        okButtonProps={{ danger: true }}
        type="warning"
      />
    </div>
  );
};
