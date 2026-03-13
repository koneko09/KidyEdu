import { Avatar, Button } from 'antd';
import { UserOutlined } from '@ant-design/icons';

import { CLASS_COLOR_THEMES } from '@/lib/constants';

export const MemberGroups = ({ groupedMembers, onAssignRole, onRemove }: any) => {
  return (
    <>
      {Object.entries(groupedMembers).map(([roleName, roleMembers]) => (
        <div key={roleName} className="space-y-3">
          <div className="text-lg font-semibold text-gray-700">
            {roleName} ({(roleMembers as any[]).length})
          </div>
          <div className="space-y-3">
            {(roleMembers as any[]).map((member, index: number) => (
              <div
                key={member?.userId}
                className="flex items-center flex-wrap gap-3 justify-between border-b border-gray-100 pb-3"
              >
                <div className="flex items-center gap-3 ">
                  <Avatar
                    icon={<UserOutlined />}
                    className={CLASS_COLOR_THEMES[index % CLASS_COLOR_THEMES.length].avatarBgClass}
                  />
                  <div>
                    <span className="text-base text-gray-800 ">
                      {[member?.firstName, member?.lastName].filter(Boolean).join(' ') ||
                        member?.userName}{' '}
                      - {member?.email}
                    </span>
                    <span className="text-sm text-gray-500 block truncate">
                      Tham gia vào {new Date(member?.joinedAt).toLocaleString('vi-VN')}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button type="link" onClick={() => onAssignRole(member)}>
                    Gán vai trò
                  </Button>
                  <Button danger type="link" onClick={() => onRemove(member)}>
                    Xóa
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </>
  );
};
