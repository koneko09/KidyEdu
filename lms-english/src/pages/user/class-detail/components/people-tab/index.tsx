import type { FC } from 'react';
import { SmileOutlined, TeamOutlined } from '@ant-design/icons';

import { ConfirmModal } from '@/components';
import { useAuthStore } from '@/lib/store/auth';

import { AssignRoleModal } from './components/assign-role-modal';
import { MemberGroups } from './components/member-groups';
import { usePeopleTab } from './hooks/use-people-tab';

interface PeopleTabProps {
  classId?: string;
  /** Chủ lớp (từ API lớp) — dùng để ẩn Gán vai trò / Xóa với học sinh */
  classOwnerId?: string | null;
}

export const PeopleTab: FC<PeopleTabProps> = ({ classId, classOwnerId }) => {
  const currentUser = useAuthStore((state) => state.currentUser);

  const canManage = (() => {
    const uid = currentUser?.id != null ? String(currentUser.id) : '';
    const oid =
      classOwnerId != null && String(classOwnerId).length > 0 ? String(classOwnerId) : null;
    if (oid) {
      return uid === oid;
    }
    return Boolean(
      classId &&
        Array.isArray(currentUser?.classOwnerIds) &&
        currentUser.classOwnerIds.some(
          (item: any) => String(item?.id ?? item?.classId ?? item) === String(classId)
        )
    );
  })();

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
    <div
      className="rounded-3xl p-6 space-y-6"
      style={{ background: 'linear-gradient(180deg, #fdf4ff 0%, #fae8ff 100%)' }}
    >
      <div>
        <h2
          className="text-2xl font-bold text-fuchsia-900 mb-1"
          style={{ fontFamily: "'Nunito', sans-serif" }}
        >
          <span className="inline-flex items-center gap-2">
            <TeamOutlined />
            Đội nhóm lớp học
          </span>
        </h2>
        <p className="text-fuchsia-700/80 text-sm" style={{ fontFamily: "'Nunito', sans-serif" }}>
          Cùng nhau học, cùng nhau chơi!
        </p>
      </div>

      <div className="space-y-8">
        {!classId && (
          <div className="text-fuchsia-800" style={{ fontFamily: "'Nunito', sans-serif" }}>
            Không tìm thấy lớp học
          </div>
        )}
        {classId && members.length === 0 && (
          <div
            className="rounded-3xl p-10 text-center border-2 border-dashed border-fuchsia-300"
            style={{ background: 'rgba(255,255,255,0.6)' }}
          >
            <p className="text-4xl mb-3">
              <SmileOutlined />
            </p>
            <p className="text-lg font-bold text-fuchsia-900" style={{ fontFamily: "'Nunito', sans-serif" }}>
              Chưa có thành viên
            </p>
            <p className="text-fuchsia-700 mt-1" style={{ fontFamily: "'Nunito', sans-serif" }}>
              Mời bạn bè tham gia lớp nhé!
            </p>
          </div>
        )}

        <MemberGroups
          groupedMembers={groupedMembers}
          onAssignRole={handleOpenAssignRole}
          onRemove={handleOpenRemoveConfirm}
          canManage={canManage}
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
