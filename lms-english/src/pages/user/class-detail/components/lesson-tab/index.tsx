import { type FC } from 'react';
import { Form } from 'antd';
import { CalendarOutlined } from '@ant-design/icons';

import { ConfirmModal } from '@/components/confirm-modal';

import { useLessonTab } from './hooks/use-lesson-tab';
import { buildLessonSavePayload } from './utils';
import { LessonToolbar } from './components/lesson-toolbar';
import { LessonContent } from './components/lesson-content';
import { LessonFormModal } from './components/lesson-form-modal';

interface LessonTabProps {
  classId?: string;
  classroom?: any;
}

export const LessonTab: FC<LessonTabProps> = ({ classId, classroom }) => {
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
    <div className="rounded-3xl p-6 space-y-6" style={{ background: 'linear-gradient(180deg, #f0fdf4 0%, #dcfce7 100%)' }}>
      <h1 className="text-2xl font-bold text-emerald-800 inline-flex items-center gap-2" style={{ fontFamily: "'Nunito', sans-serif" }}>
        <CalendarOutlined />
        {isClassOwner ? 'Quản lý buổi học' : 'Lịch buổi học'}
      </h1>

      <LessonToolbar onCreate={openCreateModal} isClassOwner={isClassOwner} />

      <LessonContent
        lessons={lessons}
        classOwnerName={classroom?.ownerName}
        requestSnapshot={requestSnapshot}
        totalRow={totalRow}
        onPageChange={handlePageChange}
        isClassOwner={isClassOwner}
        onStartMeeting={startMeeting}
        onJoinMeeting={joinMeeting}
        onEdit={openEditModal}
        onDelete={onDeleteClick}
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
