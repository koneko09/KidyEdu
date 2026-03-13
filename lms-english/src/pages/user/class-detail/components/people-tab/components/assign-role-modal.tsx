import { Modal, Radio } from 'antd';

export const AssignRoleModal = ({
  open,
  member,
  classRoles,
  selectedClassRoleId,
  onChangeRole,
  onCancel,
  onSave,
}: any) => {
  return (
    <Modal
      title="Gán vai trò thành viên"
      open={open}
      onCancel={onCancel}
      onOk={onSave}
      okText="Lưu"
      cancelText="Hủy"
    >
      <div className="space-y-2">
        <div className="text-sm text-gray-600">
          {[member?.firstName, member?.lastName].filter(Boolean).join(' ') ||
            member?.userName ||
            member?.name ||
            ''}
        </div>
        <Radio.Group
          className="w-full"
          value={selectedClassRoleId}
          onChange={(event) => onChangeRole(event.target.value)}
        >
          <div className="space-y-2">
            {classRoles.map((role: any) => (
              <label
                key={role?.id}
                className="flex items-center gap-2 border border-gray-200 rounded px-3 py-2 cursor-pointer"
              >
                <Radio value={role?.id} />

                <div className="min-w-0 flex-1">
                  <span className="text-sm text-gray-800 block truncate">{role?.roleName}</span>
                  <span className="text-sm text-gray-500 block line-clamp-2 break-all">
                    {role?.description}
                  </span>
                </div>
              </label>
            ))}
          </div>
        </Radio.Group>
      </div>
    </Modal>
  );
};
