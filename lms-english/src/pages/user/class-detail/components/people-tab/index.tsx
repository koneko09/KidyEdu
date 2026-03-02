import type { FC } from 'react';
import { Divider } from 'antd';

import { ConfirmModal } from '@/components';

import { AssignRoleModal } from './components/assign-role-modal';
import { MemberGroups } from './components/member-groups';
import { usePeopleTab } from './hooks/use-people-tab';

interface PeopleTabProps {
  classId?: string;
}

export const PeopleTab: FC<PeopleTabProps> = ({ classId }) => {
  const {
    members,
    groupedMembers,
    assignOpen,
    classRoles,
    selectedMember,
    selectedClassRoleId,
    confirmRemoveOpen,
    handleOpenAssignRole,
    handleOpenRemoveConfirm,
    handleCloseRemoveConfirm,
    handleConfirmRemoveMember,
    handleAssignRole,
    setAssignOpen,
    setSelectedMember,
    setSelectedClassRoleId,
  } = usePeopleTab({ classId });

  return (
    <div className="pl-0 md:pl-6 ">
      <div className="mb-2">
        <h2 className="text-2xl font-semibold text-gray-800">Thành viên</h2>
      </div>
      <Divider className="!my-0" />

      <div className="space-y-6 mt-4">
        {!classId && <div className="text-gray-500">Không tìm thấy lớp học</div>}
        {classId && members.length === 0 && <div className="text-gray-500">Chưa có thành viên</div>}

        <MemberGroups
          groupedMembers={groupedMembers}
          onAssignRole={handleOpenAssignRole}
          onRemove={handleOpenRemoveConfirm}
        />
      </div>

      <AssignRoleModal
        open={assignOpen}
        member={selectedMember}
        classRoles={classRoles}
        selectedClassRoleId={selectedClassRoleId}
        onChangeRole={(value: string) => setSelectedClassRoleId(value)}
        onCancel={() => {
          setAssignOpen(false);
          setSelectedMember(null);
          setSelectedClassRoleId(undefined);
        }}
        onSave={handleAssignRole}
      />

      <ConfirmModal
        open={confirmRemoveOpen}
        onConfirm={handleConfirmRemoveMember}
        onCancel={handleCloseRemoveConfirm}
        title="Xóa thành viên"
        content="Bạn có chắc muốn xóa thành viên này khỏi lớp?"
        okText="Xóa"
        cancelText="Hủy"
        okButtonProps={{ danger: true }}
        type="warning"
      />
    </div>
  );
};
