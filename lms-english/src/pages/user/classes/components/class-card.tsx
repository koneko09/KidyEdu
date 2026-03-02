import type { FC } from 'react';
import { Avatar, Dropdown, Tooltip } from 'antd';
import { Link, useNavigate } from 'react-router-dom';
import {
  LineChartOutlined,
  MoreOutlined,
  TeamOutlined,
  UserOutlined,
  EditOutlined,
  DeleteOutlined,
} from '@ant-design/icons';
import type { MenuProps } from 'antd';

interface ClassCardProps {
  classroom: any;
  isOwner: boolean;
  onEdit?: (classroom: any) => void;
  onDelete?: (id: string) => void;
  onViewStats?: (id: string) => void;
}

export const ClassCard: FC<ClassCardProps> = ({
  classroom,
  isOwner,
  onViewStats,
  onEdit,
  onDelete,
}) => {
  const navigate = useNavigate();
  const headerBgClass = classroom?.headerBgClass || 'bg-blue-700';
  const avatarBgClass = classroom?.avatarBgClass || 'bg-blue-400';
  const classDetailPath = `/user/classes/${classroom?.id}`;

  const handleViewClass = () => {
    if (onViewStats) {
      onViewStats(classroom.id);
      return;
    }

    if (classroom?.id) {
      navigate(classDetailPath);
    }
  };

  const ownerMenuItems: MenuProps['items'] = [
    {
      key: 'edit',
      icon: <EditOutlined />,
      label: 'Chỉnh sửa lớp học',
      onClick: () => onEdit?.(classroom),
    },
    {
      key: 'delete',
      icon: <DeleteOutlined />,
      label: 'Xoá lớp học',
      danger: true,
      onClick: () => onDelete?.(classroom.id),
    },
  ];

  const memberMenuItems: MenuProps['items'] = [
    {
      key: 'leave',
      icon: <DeleteOutlined />,
      label: 'Rời khỏi lớp học',
      danger: true,
    },
  ];

  return (
    <div
      className="rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer bg-white border border-gray-100"
      style={{ width: 280 }}
    >
      {/* ── Cover header ── */}
      <div className={`relative min-h-24 p-3 pb-8 ${headerBgClass}`} onClick={handleViewClass}>
        {/* Class name */}
        <Link
          to={classDetailPath}
          className="group block pr-16"
          onClick={(e) => e.stopPropagation()}
        >
          <p className="text-white font-semibold text-base leading-snug line-clamp-1 underline-offset-2 group-hover:underline">
            {classroom?.className}
          </p>
          <p className="text-white/80 text-xs underline-offset-2 group-hover:underline">
            {classroom?.ownerName}
          </p>
          <p className="text-white/70 text-xs whitespace-normal break-words line-clamp-2 underline-offset-2 group-hover:underline">
            {classroom?.description}
          </p>
        </Link>

        {/* Avatar — positioned bottom-right like Google Classroom */}
        <div className="absolute -bottom-5 right-4">
          <Avatar
            size={52}
            className={avatarBgClass}
            src={classroom.ownerAvatar}
            icon={!classroom.ownerAvatar && <UserOutlined />}
            style={{
              border: '2px solid white',
            }}
          />
        </div>
      </div>

      {/* ── Body spacer (for avatar overflow) ── */}
      <div className="h-8" />

      {/* ── Member count ── */}
      <div
        className="px-3 pb-2 flex items-center gap-1 text-gray-400 text-xs"
        onClick={handleViewClass}
      >
        <TeamOutlined />
        <span>{classroom.memberCount || 0} thành viên</span>
      </div>

      {/* ── Divider ── */}
      <div className="border-t border-gray-100" />

      {/* ── Action toolbar ── */}
      <div className="flex items-center justify-between px-2 py-1">
        {/* Left: stats (only for owner) or placeholder */}
        <div className="flex gap-1">
          {isOwner && (
            <Tooltip title="Thống kê">
              <button
                onClick={() => onViewStats?.(classroom.id)}
                onClickCapture={(e) => e.stopPropagation()}
                className="w-9 h-9 rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-100 transition-colors"
              >
                <LineChartOutlined />
              </button>
            </Tooltip>
          )}
        </div>

        {/* Right: folder + more */}
        <div className="flex gap-1">
          <Dropdown
            menu={{ items: isOwner ? ownerMenuItems : memberMenuItems }}
            trigger={['click']}
            placement="bottomRight"
          >
            <button
              className="w-9 h-9 rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-100 transition-colors"
              onClick={(e) => e.stopPropagation()}
            >
              <MoreOutlined />
            </button>
          </Dropdown>
        </div>
      </div>
    </div>
  );
};
