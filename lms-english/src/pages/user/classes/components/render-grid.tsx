import React from 'react';
import { Empty } from 'antd';
import { ClassCard } from './class-card';
import { CLASS_COLOR_THEMES } from '@/lib/constants';

interface RenderGridProps {
  list: any[];
  isOwner: boolean;
  handleEdit: (classroom: any) => void;
  handleDelete: (id: string) => void;
}

const RenderGrid: React.FC<RenderGridProps> = ({ list, isOwner, handleEdit, handleDelete }) => {
  if (!list || list.length === 0) {
    return (
      <Empty
        className="mt-12"
        description={
          isOwner
            ? 'Bạn chưa tạo lớp học nào. Nhấn "Tạo lớp học" để bắt đầu.'
            : 'Bạn chưa tham gia lớp học nào. Nhấn "Tham gia lớp học" để nhập mã.'
        }
      />
    );
  }

  return (
    <div className="flex flex-wrap gap-6 pt-2">
      {list.map((classroom, index) => {
        const themeIndex = index % CLASS_COLOR_THEMES.length;
        const colorTheme = CLASS_COLOR_THEMES[themeIndex];

        const classroomWithTheme = {
          ...classroom,
          headerBgClass: colorTheme.headerBgClass,
          avatarBgClass: colorTheme.avatarBgClass,
        };

        return (
          <ClassCard
            key={classroom.id || `${classroom?.name || 'class'}-${index}`}
            classroom={classroomWithTheme}
            isOwner={isOwner}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        );
      })}
    </div>
  );
};

export default RenderGrid;
