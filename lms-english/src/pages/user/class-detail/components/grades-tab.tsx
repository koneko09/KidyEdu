import type { FC } from 'react';
import { Button } from 'antd';
import { CalendarOutlined, PlusOutlined } from '@ant-design/icons';

export const GradesTab: FC = () => {
  return (
    <div className="h-[40vh] flex flex-col items-center justify-center gap-3 text-center">
      <CalendarOutlined className="text-5xl text-gray-400" />
      <div className="text-xl font-semibold text-gray-700">Tạo bài tập để xem điểm</div>
      <Button type="link" icon={<PlusOutlined />}>
        Tạo bài tập
      </Button>
    </div>
  );
};
