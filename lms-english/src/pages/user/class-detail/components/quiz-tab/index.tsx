import type { FC } from 'react';

import { ConfirmModal } from '@/components/confirm-modal';

import { useQuizTab } from './hooks/use-quiz-tab';
import { buildQuizCollapseItems } from './utils';
import { QuizToolbar } from './components/quiz-toolbar';
import { QuizContent } from './components/quiz-content';

interface QuizTabProps {
  classId?: string;
}

export const QuizTab: FC<QuizTabProps> = ({ classId }) => {
  const {
    quizSessions,
    totalRow,
    deleteOpen,
    resetKey,
    requestSnapshot,
    handleDelete,
    handleConfirmDelete,
    openCreatePage,
    openEditPage,
    openViewPage,
    handleJoin,
    handleSearch,
    handleReset,
    handlePageChange,
    setDeleteOpen,
    setDeleteId,
  } = useQuizTab({ classId });

  const collapseItems = buildQuizCollapseItems({
    quizSessions,
    requestSnapshot,
    onView: openViewPage,
    onEdit: openEditPage,
    onDelete: handleDelete,
    onJoin: handleJoin,
  });

  return (
    <div className="bg-white rounded space-y-6">
      <h1 className="text-2xl font-bold">Quản lý Quiz</h1>

      <QuizToolbar
        onSearch={handleSearch}
        resetKey={resetKey}
        initialValues={requestSnapshot}
        onReset={handleReset}
        onCreate={openCreatePage}
      />

      <QuizContent
        quizSessions={quizSessions}
        collapseItems={collapseItems}
        requestSnapshot={requestSnapshot}
        totalRow={totalRow}
        onPageChange={handlePageChange}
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
              Bạn có chắc chắn muốn xóa <strong>quiz</strong> này không?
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
