import type { ChangeEvent, FC } from 'react';
import { useRef, useState } from 'react';
import { Avatar, Dropdown, Tooltip } from 'antd';
import { Link, useNavigate } from 'react-router-dom';
import {
  LineChartOutlined,
  MoreOutlined,
  TeamOutlined,
  UserOutlined,
  EditOutlined,
  DeleteOutlined,
  CameraOutlined,
  PictureOutlined,
} from '@ant-design/icons';
import type { MenuProps } from 'antd';
import { getMinioUrl } from '@/lib/utils/minio';
import { classService } from '@/api/service/class';
import { notificationService } from '@/api/service';

const FONT = `'Nunito', sans-serif`;

interface ClassCardProps {
  classroom: any;
  isOwner: boolean;
  onEdit?: (classroom: any) => void;
  onDelete?: (id: string) => void;
  onViewStats?: (id: string) => void;
  /** Gọi sau khi đổi/xóa ảnh lớp để refetch danh sách */
  onAvatarUpdated?: () => void;
}

export const ClassCard: FC<ClassCardProps> = ({
  classroom,
  isOwner,
  onViewStats,
  onEdit,
  onDelete,
  onAvatarUpdated,
}) => {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [avatarUploading, setAvatarUploading] = useState(false);

  const headerGradient =
    classroom?.headerGradient ||
    'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
  const avatarRing = classroom?.avatarRingClass || 'ring-violet-300';
  const classDetailPath = `/user/classes/${classroom?.id}`;

  const rawClassAvatar = classroom?.avatarUrl ?? classroom?.AvatarUrl;
  const classAvatarSrc =
    rawClassAvatar &&
    (String(rawClassAvatar).startsWith('http') || String(rawClassAvatar).startsWith('data:'))
      ? String(rawClassAvatar)
      : getMinioUrl(rawClassAvatar);

  const rawOwnerAvatar = classroom?.ownerAvatar ?? classroom?.OwnerAvatar;
  const ownerAvatarSrc =
    rawOwnerAvatar &&
    (String(rawOwnerAvatar).startsWith('http') || String(rawOwnerAvatar).startsWith('data:'))
      ? String(rawOwnerAvatar)
      : getMinioUrl(rawOwnerAvatar);

  /** Ưu tiên ảnh lớp, không có thì ảnh GV */
  const displayAvatarSrc = classAvatarSrc || ownerAvatarSrc;

  const handlePickAvatar = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isOwner || avatarUploading) return;
    fileInputRef.current?.click();
  };

  const handleAvatarFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !classroom?.id) return;

    setAvatarUploading(true);
    try {
      const res = await classService.updateAvatar(classroom.id, file);
      if (res.data?.isSuccess === false) {
        notificationService.error(res.data?.message || 'Không thể tải ảnh lên.');
        return;
      }
      notificationService.success('Đã cập nhật ảnh lớp!');
      onAvatarUpdated?.();
    } catch (err: any) {
      notificationService.error(err?.response?.data?.message || 'Không thể tải ảnh lên.');
    } finally {
      setAvatarUploading(false);
    }
  };

  const handleViewClass = () => {
    if (onViewStats) {
      onViewStats(classroom.id);
      return;
    }

    if (classroom?.id) {
      navigate(classDetailPath);
    }
  };

  /** Click vào vùng đổi avatar / nút máy ảnh — không vào chi tiết lớp */
  const handleCardClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const t = e.target as HTMLElement;
    if (t.closest('[data-stop-card-nav="true"]')) {
      return;
    }
    handleViewClass();
  };

  const ownerMenuItems: MenuProps['items'] = [
    {
      key: 'edit',
      icon: <EditOutlined />,
      label: 'Chỉnh sửa lớp học',
      onClick: () => onEdit?.(classroom),
    },
    {
      key: 'removeAvatar',
      icon: <PictureOutlined />,
      label: 'Xóa ảnh lớp',
      disabled: !rawClassAvatar,
      onClick: ({ domEvent }) => {
        domEvent.stopPropagation();
        if (!classroom?.id || !rawClassAvatar) return;
        setAvatarUploading(true);
        void (async () => {
          try {
            const res = await classService.removeAvatar(classroom.id);
            if (res.data?.isSuccess === false) {
              notificationService.error(res.data?.message || 'Không thể xóa ảnh.');
              return;
            }
            notificationService.success('Đã xóa ảnh lớp.');
            onAvatarUpdated?.();
          } catch (err: any) {
            notificationService.error(err?.response?.data?.message || 'Không thể xóa ảnh.');
          } finally {
            setAvatarUploading(false);
          }
        })();
      },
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
      className="group w-full max-w-sm rounded-3xl overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl cursor-pointer bg-white border-2 border-white/80"
      style={{
        boxShadow: '0 12px 40px rgba(0,0,0,0.1)',
      }}
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') handleViewClass();
      }}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        aria-hidden
        onChange={handleAvatarFile}
      />

      {/* Header gradient + pattern */}
      <div className="relative min-h-[7.5rem] p-4 pb-10" style={{ background: headerGradient }}>
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            background:
              'radial-gradient(circle at 10% 20%, rgba(255,255,255,0.45) 0%, transparent 35%), radial-gradient(circle at 90% 80%, rgba(255,255,255,0.25) 0%, transparent 40%)',
          }}
        />
        <Link
          to={classDetailPath}
          className="relative z-[1] block pr-14"
          onClick={(e) => e.stopPropagation()}
        >
          <p
            className="text-white font-bold text-lg leading-snug line-clamp-2 drop-shadow-sm"
            style={{ fontFamily: FONT }}
          >
            {classroom?.className}
          </p>
          <p className="text-white/95 text-sm mt-1 font-semibold line-clamp-1" style={{ fontFamily: FONT }}>
            <span className="inline-flex items-center gap-1.5">
              <UserOutlined />
              {classroom?.ownerName}
            </span>
          </p>
          {classroom?.description ? (
            <p className="text-white/80 text-xs mt-1 line-clamp-2">{classroom?.description}</p>
          ) : null}
        </Link>

        <div
          data-stop-card-nav="true"
          className="absolute -bottom-6 right-4 z-[3] pointer-events-auto"
          onClick={(e) => e.stopPropagation()}
          onMouseDown={(e) => e.stopPropagation()}
          onKeyDown={(e) => e.stopPropagation()}
        >
          <div className="relative">
            <Tooltip title={isOwner ? 'Đổi ảnh lớp' : undefined} mouseEnterDelay={0.3}>
              <button
                type="button"
                className={`rounded-full border-0 p-0 bg-transparent ${isOwner ? 'cursor-pointer' : 'cursor-default'}`}
                onClick={handlePickAvatar}
                onMouseDown={(e) => e.stopPropagation()}
                disabled={!isOwner || avatarUploading}
              >
                <Avatar
                  size={56}
                  className={`ring-4 ring-white shadow-lg ${avatarRing} ${avatarUploading ? 'opacity-70' : ''}`}
                  src={displayAvatarSrc}
                  icon={!displayAvatarSrc && <UserOutlined />}
                />
              </button>
            </Tooltip>
            {isOwner && (
              <button
                type="button"
                className="absolute -bottom-0.5 -right-0.5 w-7 h-7 rounded-full bg-white shadow-md flex items-center justify-center text-violet-600 border-2 border-violet-100 hover:scale-110 transition-transform z-10"
                onClick={handlePickAvatar}
                onMouseDown={(e) => e.stopPropagation()}
                disabled={avatarUploading}
                aria-label="Tải ảnh lớp"
              >
                <CameraOutlined className="text-sm" />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="h-7" />

      <div
        className="px-4 pb-3"
        style={{
          background: 'linear-gradient(180deg, #fffbeb 0%, #ffffff 100%)',
        }}
      >
        <div
          className="inline-flex items-center gap-2 px-3 py-2 rounded-2xl text-sm font-bold text-amber-900"
          style={{
            background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
            fontFamily: FONT,
            boxShadow: '0 2px 10px rgba(251, 191, 36, 0.35)',
          }}
        >
          <TeamOutlined className="text-amber-700" />
          <span>{classroom.memberCount || 0} bạn học</span>
        </div>
      </div>

      <div
        className="flex items-center justify-between px-3 py-2 border-t-2"
        style={{ borderColor: 'rgba(251, 191, 36, 0.35)' }}
      >
        <div className="flex gap-1">
          {isOwner && (
            <Tooltip title="Thống kê lớp">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onViewStats?.(classroom.id);
                }}
                className="w-11 h-11 rounded-2xl flex items-center justify-center text-violet-700 transition-transform hover:scale-110"
                style={{
                  background: 'linear-gradient(135deg, #ede9fe 0%, #ddd6fe 100%)',
                  fontFamily: FONT,
                }}
              >
                <LineChartOutlined className="text-lg" />
              </button>
            </Tooltip>
          )}
        </div>

        <Dropdown
          menu={{ items: isOwner ? ownerMenuItems : memberMenuItems }}
          trigger={['click']}
          placement="bottomRight"
        >
          <button
            type="button"
            className="w-11 h-11 rounded-2xl flex items-center justify-center text-amber-900 transition-transform hover:scale-110"
            style={{
              background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <MoreOutlined className="text-lg" />
          </button>
        </Dropdown>
      </div>
    </div>
  );
};
