import { useMemo, type FC } from 'react';
import { Form } from 'antd';

import { ConfirmModal } from '@/components/confirm-modal';

import { useLessonTab } from './hooks/use-lesson-tab';
import { buildLessonCollapseItems, buildLessonSavePayload } from './utils';
import { LessonToolbar } from './components/lesson-toolbar';
import { LessonContent } from './components/lesson-content';
import { LessonFormModal } from './components/lesson-form-modal';

interface LessonTabProps {
  classId?: string;
}

export const LessonTab: FC<LessonTabProps> = ({ classId }) => {
  const [form] = Form.useForm();
  const {
    lessons,
    totalRow,
    requestSnapshot,
    modalOpen,
    editingLesson,
    deleteOpen,
    openCreateModal,
    openEditModal,
    closeModal,
    onDeleteClick,
    handleConfirmDelete,
    handleSaveLesson,
    isClassOwner,
    startMeeting,
    joinMeeting,
    handlePageChange,
    setDeleteOpen,
    setDeleteId,
  } = useLessonTab({ classId });

  const collapseItems = useMemo(() => {
    return buildLessonCollapseItems({
      lessons,
      requestSnapshot,
      isClassOwner,
      onStartMeeting: startMeeting,
      onJoinMeeting: joinMeeting,
      onEdit: openEditModal,
      onDelete: onDeleteClick,
    });
  }, [
    isClassOwner,
    joinMeeting,
    lessons,
    onDeleteClick,
    openEditModal,
    requestSnapshot,
    startMeeting,
  ]);

  const handleSubmit = async () => {
    if (!classId) {
      return;
    }

    const values = await form.validateFields();
    const payload = buildLessonSavePayload({ classId, values });
    await handleSaveLesson(payload);
  };

  return (
    <div className="bg-white rounded space-y-6">
      <h1 className="text-2xl font-bold">Quản lý buổi học</h1>

      <LessonToolbar onCreate={openCreateModal} />

      <LessonContent
        lessons={lessons}
        collapseItems={collapseItems}
        requestSnapshot={requestSnapshot}
        totalRow={totalRow}
        onPageChange={handlePageChange}
      />

      <LessonFormModal
        form={form}
        open={modalOpen}
        editingLesson={editingLesson}
        onCancel={closeModal}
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
              Bạn có chắc chắn muốn xóa <strong>buổi học</strong> này không?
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

export default LessonTab;
