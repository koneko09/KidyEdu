import { Avatar, Button } from 'antd';
import {
  CalendarOutlined,
  DeleteOutlined,
  TeamOutlined,
  UserOutlined,
  UsergroupAddOutlined,
  SettingOutlined,
} from '@ant-design/icons';
import type { ReactNode } from 'react';
import { getMinioUrl } from '@/lib/utils/minio';

const CARD_GRADIENTS = [
  'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
  'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
  'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
  'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
];

const AVATAR_GRADIENTS = [
  'linear-gradient(145deg, #fbbf24 0%, #f59e0b 100%)',
  'linear-gradient(145deg, #a78bfa 0%, #7c3aed 100%)',
  'linear-gradient(145deg, #34d399 0%, #059669 100%)',
  'linear-gradient(145deg, #f472b6 0%, #db2777 100%)',
  'linear-gradient(145deg, #38bdf8 0%, #0284c7 100%)',
  'linear-gradient(145deg, #fb923c 0%, #ea580c 100%)',
];

/** Avatar từ API (camelCase / PascalCase), URL đầy đủ qua MinIO */
function getMemberAvatarUrl(member: any): string | undefined {
  const raw = member?.avatar ?? member?.Avatar;
  if (raw == null || String(raw).trim() === '') return undefined;
  const s = String(raw).trim();
  if (s.startsWith('http://') || s.startsWith('https://') || s.startsWith('data:')) {
    return s;
  }
  return getMinioUrl(s);
}

function getInitials(member: any): string {
  const name = String(member?.fullName || member?.email || '?').trim();
  const parts = name.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase() || '?';
}

function sectionEmojiAndTitle(roleName: string): { icon: ReactNode; title: string } {
  const r = roleName.toLowerCase();
  if (r.includes('học sinh') || r.includes('student')) {
    return { icon: <TeamOutlined />, title: roleName };
  }
  if (r.includes('giáo viên') || r.includes('teacher') || r.includes('chủ')) {
    return { icon: <UserOutlined />, title: roleName };
  }
  if (r.includes('phụ huynh') || r.includes('parent')) {
    return { icon: <UsergroupAddOutlined />, title: roleName };
  }
  return { icon: <TeamOutlined />, title: roleName };
}

export const MemberGroups = ({
  groupedMembers,
  onAssignRole,
  onRemove,
  canManage = true,
}: {
  groupedMembers: Record<string, any[]>;
  onAssignRole: (m: any) => void;
  onRemove: (m: any) => void;
  canManage?: boolean;
}) => {
  return (
    <>
      {Object.entries(groupedMembers).map(([roleName, roleMembers], groupIndex) => {
        const list = roleMembers as any[];
        const { icon, title } = sectionEmojiAndTitle(roleName);

        return (
          <div key={roleName} className="space-y-4">
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-lg font-bold text-violet-900"
              style={{
                background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
                boxShadow: '0 4px 14px rgba(251, 191, 36, 0.35)',
                fontFamily: "'Nunito', sans-serif",
              }}
            >
              <span className="text-2xl inline-flex" aria-hidden>
                {icon}
              </span>
              {title}{' '}
              <span className="text-violet-600">({list.length})</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {list.map((member, index: number) => {
                const globalIndex = groupIndex * 100 + index;
                const cardBg = CARD_GRADIENTS[globalIndex % CARD_GRADIENTS.length];
                const avBg = AVATAR_GRADIENTS[globalIndex % AVATAR_GRADIENTS.length];
                const displayName =
                  member?.fullName ?? member?.FullName ?? member?.email ?? member?.Email ?? 'Bạn';
                const email = member?.email ?? member?.Email;
                const avatarSrc = getMemberAvatarUrl(member);

                return (
                  <div
                    key={member?.userId || member?.id || index}
                    className="rounded-3xl overflow-hidden transition-transform duration-200 hover:scale-[1.02] hover:shadow-xl"
                    style={{
                      background: cardBg,
                      boxShadow: '0 8px 28px rgba(0,0,0,0.12)',
                    }}
                  >
                    <div className="p-4 md:p-5 flex flex-col sm:flex-row sm:items-center gap-4">
                      <div className="flex items-center gap-4 flex-1 min-w-0">
                        {avatarSrc ? (
                          <Avatar
                            size={72}
                            src={avatarSrc}
                            className="flex-shrink-0 border-4 border-white/90 shadow-lg"
                          />
                        ) : (
                          <div
                            className="flex-shrink-0 w-[72px] h-[72px] rounded-2xl flex items-center justify-center text-2xl font-black text-white border-4 border-white/50 shadow-lg"
                            style={{
                              background: avBg,
                              fontFamily: "'Nunito', sans-serif",
                            }}
                          >
                            {getInitials(member)}
                          </div>
                        )}
                        <div className="min-w-0">
                          <div
                            className="text-lg md:text-xl font-bold text-white truncate"
                            style={{
                              textShadow: '0 2px 4px rgba(0,0,0,0.2)',
                              fontFamily: "'Nunito', sans-serif",
                            }}
                          >
                            {displayName}
                          </div>
                          {email && displayName !== email && (
                            <div className="text-sm text-white/90 truncate mt-0.5">{email}</div>
                          )}
                          <div
                            className="text-xs text-white/85 mt-2 inline-flex items-center gap-1 px-2 py-1 rounded-lg"
                            style={{ background: 'rgba(0,0,0,0.15)' }}
                          >
                            <CalendarOutlined />
                            Tham gia{' '}
                            {member?.joinedAt
                              ? new Date(member.joinedAt).toLocaleString('vi-VN')
                              : '—'}
                          </div>
                        </div>
                      </div>

                      {canManage && (
                        <div className="flex flex-wrap gap-2 sm:flex-col sm:min-w-[140px]">
                          <Button
                            size="middle"
                            icon={<SettingOutlined />}
                            onClick={() => onAssignRole(member)}
                            className="!rounded-xl !font-bold !border-0 !text-violet-800"
                            style={{
                              background: 'rgba(255,255,255,0.95)',
                              fontFamily: "'Nunito', sans-serif",
                              boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
                            }}
                          >
                            Gán vai trò
                          </Button>
                          <Button
                            size="middle"
                            danger
                            icon={<DeleteOutlined />}
                            onClick={() => onRemove(member)}
                            className="!rounded-xl !font-bold !border-0"
                            style={{
                              background: 'rgba(254, 226, 226, 0.95)',
                              color: '#b91c1c',
                              fontFamily: "'Nunito', sans-serif",
                              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                            }}
                          >
                            Xóa
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </>
  );
};
