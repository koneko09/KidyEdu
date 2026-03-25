import React from 'react';
import { Empty } from 'antd';
import { ReadOutlined } from '@ant-design/icons';
import { ClassCard } from './class-card';

interface RenderGridProps {
  list: any[];
  isOwner: boolean;
  handleEdit: (classroom: any) => void;
  handleDelete: (id: string) => void;
  onAvatarUpdated?: () => void;
}

/** Gradient “phòng học” — xen kẽ cho từng thẻ */
export const HEADER_GRADIENTS = [
  'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
  'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
  'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
  'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
  'linear-gradient(135deg, #ff9a56 0%, #ff6a88 100%)',
  'linear-gradient(135deg, #5eead4 0%, #0d9488 100%)',
];

const AVATAR_RING = [
  'ring-violet-300',
  'ring-teal-300',
  'ring-pink-300',
  'ring-sky-300',
  'ring-amber-300',
  'ring-fuchsia-300',
  'ring-orange-300',
  'ring-emerald-300',
];

const RenderGrid: React.FC<RenderGridProps> = ({
  list,
  isOwner,
  handleEdit,
  handleDelete,
  onAvatarUpdated,
}) => {
  if (!list || list.length === 0) {
    return (
      <div
        className="rounded-3xl p-12 text-center border-2 border-dashed border-amber-400/50"
        style={{ background: 'rgba(255,255,255,0.55)' }}
      >
        <p className="text-6xl mb-4 text-amber-700">
          <ReadOutlined />
        </p>
        <Empty
          description={
            <span
              className="text-amber-900 text-base font-semibold"
              style={{ fontFamily: "'Nunito', sans-serif" }}
            >
              {isOwner
                ? 'Chưa có lớp nào — bấm “Tạo lớp học” để mở phòng học đầu tiên nhé!'
                : 'Chưa tham gia lớp nào — dùng “Tham gia lớp” để nhập mã!'}
            </span>
          }
        />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8 pt-2 justify-items-center sm:justify-items-stretch">
      {list.map((classroom, index) => {
        const themeIndex = index % HEADER_GRADIENTS.length;

        const classroomWithTheme = {
          ...classroom,
          headerGradient: HEADER_GRADIENTS[themeIndex],
          avatarRingClass: AVATAR_RING[themeIndex % AVATAR_RING.length],
        };

        return (
          <ClassCard
            key={classroom.id || `${classroom?.name || 'class'}-${index}`}
            classroom={classroomWithTheme}
            isOwner={isOwner}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onAvatarUpdated={onAvatarUpdated}
          />
        );
      })}
    </div>
  );
};

export default RenderGrid;
