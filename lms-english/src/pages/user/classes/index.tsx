import { type FC } from 'react';

import ConfirmModal from '@/components/confirm-modal';

import { CreateClassModal } from './components/create-class-modal';
import { JoinClassModal } from './components/join-class-modal';
import { ClassesHeader } from './components/classes-header';
import { ClassesTabsContent } from './components/classes-tabs-content';
import { useUserClasses } from './hooks/use-user-classes.tsx';

export const UserClassesPage: FC = () => {
  const {
    currentUser,
    createOpen,
    joinOpen,
    confirmDeleteOpen,
    editingClassData,
    activeTab,
    tabItems,
    activeClasses,
    isOwnerTab,
    setCreateOpen,
    setJoinOpen,
    setConfirmDeleteOpen,
    setDeleteClassId,
    setEditingClassData,
    setActiveTab,
    handleCreated,
    handleUpdated,
    handleJoined,
    handleDelete,
    handleConfirmDelete,
    handleEdit,
  } = useUserClasses();

  return (
    <div className="p-6">
      <div className="space-y-6">
        <ClassesHeader
          onCreate={() => {
            setEditingClassData(null);
            setCreateOpen(true);
          }}
          onJoin={() => setJoinOpen(true)}
        />

        <ClassesTabsContent
          activeTab={activeTab}
          tabItems={tabItems}
          isOwnerTab={isOwnerTab}
          activeClasses={activeClasses}
          onTabChange={setActiveTab}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />

        <CreateClassModal
          open={createOpen}
          onClose={() => {
            setCreateOpen(false);
            setEditingClassData(null);
          }}
          onSubmit={editingClassData?.id ? handleUpdated : handleCreated}
          mode={editingClassData?.id ? 'edit' : 'create'}
          initialValues={editingClassData}
        />

        <JoinClassModal
          open={joinOpen}
          onClose={() => setJoinOpen(false)}
          onJoined={handleJoined}
          currentUser={currentUser}
        />

        <ConfirmModal
          open={confirmDeleteOpen}
          onConfirm={handleConfirmDelete}
          onCancel={() => {
            setConfirmDeleteOpen(false);
            setDeleteClassId(null);
          }}
          title="Xoá lớp học?"
          content="Hành động này không thể hoàn tác."
          okText="Xoá"
          cancelText="Huỷ"
          okButtonProps={{ danger: true }}
          type="warning"
        />
      </div>
    </div>
  );
};
