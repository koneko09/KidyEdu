import type { FC } from 'react';
import { PlayCircleOutlined } from '@ant-design/icons';

import { ConfirmModal } from '@/components/confirm-modal';

import { useQuizTab } from './hooks/use-quiz-tab';
import { QuizToolbar } from './components/quiz-toolbar';
import { QuizContent } from './components/quiz-content';
import { QuizStatsModal } from './components/quiz-stats-modal';
import { useAuthStore } from '@/lib/store/auth';

interface QuizTabProps {
  classId?: string;
  classroom?: any;
}

export const QuizTab: FC<QuizTabProps> = ({ classId, classroom }) => {
  const currentUser = useAuthStore((state) => state.currentUser);
  const canManage =
    Boolean(
      classId &&
        Array.isArray(currentUser?.classOwnerIds) &&
        currentUser?.classOwnerIds?.some((id: any) => String(id) === String(classId))
    ) || false;

  const {
    quizSessions,
    totalRow,
    completedSessionIds,
    deleteOpen,
    resetKey,
    requestSnapshot,
    statsOpen,
    statsSessionId,
    statsSessionTitle,
    handleDelete,
    handleConfirmDelete,
    openCreatePage,
    openEditPage,
    openViewPage,
    handleJoin,
    handleStart,
    handleOpenLobby,
    handleViewStats,
    handleViewMyResults,
    handleSearch,
    handleReset,
    handlePageChange,
    setDeleteOpen,
    setDeleteId,
    setStatsOpen,
  } = useQuizTab({ classId, canManage });

  return (
    <div className="rounded-3xl p-6 space-y-6" style={{ background: 'linear-gradient(180deg, #f5f3ff 0%, #ede9fe 100%)' }}>
      <h1 className="text-2xl font-bold text-violet-800 inline-flex items-center gap-2" style={{ fontFamily: "'Nunito', sans-serif" }}>
        <PlayCircleOutlined />
        {canManage ? 'Quản lý Quiz' : 'Sân chơi Quiz'}
      </h1>

      <QuizToolbar
        onSearch={handleSearch}
        resetKey={resetKey}
        initialValues={requestSnapshot}
        onReset={handleReset}
        onCreate={canManage ? openCreatePage : undefined}
      />

      <QuizContent
        quizSessions={quizSessions}
        requestSnapshot={requestSnapshot}
        completedSessionIds={completedSessionIds}
        canManage={canManage}
        onView={openViewPage}
        onEdit={canManage ? openEditPage : undefined}
        onDelete={canManage ? handleDelete : undefined}
        onJoin={handleJoin}
        onStart={canManage ? handleStart : undefined}
        onViewStats={canManage ? handleViewStats : undefined}
        onViewMyResults={handleViewMyResults}
        onOpenLobby={handleOpenLobby}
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

      <QuizStatsModal
        open={statsOpen}
        onClose={() => setStatsOpen(false)}
        sessionId={statsSessionId}
        sessionTitle={statsSessionTitle}
        excludeUserIds={[classroom?.ownerId ?? classroom?.OwnerId].filter(Boolean)}
      />
    </div>
  );
};
