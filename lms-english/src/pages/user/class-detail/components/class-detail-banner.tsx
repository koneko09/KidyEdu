import type { FC } from 'react';
import { Button } from 'antd';
import { ReloadOutlined } from '@ant-design/icons';

interface ClassDetailBannerProps {
  classroom: any;
}

export const ClassDetailBanner: FC<ClassDetailBannerProps> = ({ classroom }) => {
  return (
    <div className="rounded-xl bg-teal-700 h-50 text-white p-6 relative overflow-hidden">
      <div className="relative z-10">
        <h1 className="text-3xl font-bold mb-2">{classroom?.className}</h1>
        <p className="text-lg text-white/90">{classroom?.ownerName}</p>
      </div>
      <Button className="!absolute top-4 right-4" icon={<ReloadOutlined />}>
        Tuỳ chỉnh
      </Button>
    </div>
  );
};
