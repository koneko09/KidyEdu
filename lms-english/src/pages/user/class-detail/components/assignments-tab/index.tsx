import type { FC } from 'react';

import { ConfirmModal } from '@/components/confirm-modal';

import { useAssignmentsTab } from './hooks/use-assignments-tab';
import { buildAssignmentCollapseItems } from './utils';
import { AssignmentsToolbar } from './components/assignments-toolbar';
import { AssignmentsContent } from './components/assignments-content';

interface AssignmentsTabProps {
  classId?: string;
}

export const AssignmentsTab: FC<AssignmentsTabProps> = ({ classId }) => {
  const {
    assignments,
    totalRow,
    deleteOpen,
    resetKey,
    requestSnapshot,
    handleDelete,
    handleConfirmDelete,
    openCreatePage,
    openEditPage,
    openViewPage,
    handleSearch,
    handleReset,
    handlePageChange,
    setDeleteOpen,
    setDeleteId,
  } = useAssignmentsTab({ classId });

  const collapseItems = buildAssignmentCollapseItems({
    assignments,
    requestSnapshot,
    onView: openViewPage,
    onEdit: openEditPage,
    onDelete: handleDelete,
  });

  return (
    <div className="bg-white rounded space-y-6">
      <h1 className="text-2xl font-bold">Quản lý bài tập</h1>

      <AssignmentsToolbar
        onSearch={handleSearch}
        resetKey={resetKey}
        initialValues={requestSnapshot}
        onReset={handleReset}
        onCreate={openCreatePage}
      />

      <AssignmentsContent
        assignments={assignments}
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
              Bạn có chắc chắn muốn xóa <strong>bài tập</strong> này không?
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
