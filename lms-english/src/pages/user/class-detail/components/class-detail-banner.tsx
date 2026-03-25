import type { FC } from 'react';
import { UserOutlined } from '@ant-design/icons';

interface ClassDetailBannerProps {
  classroom: any;
}

export const ClassDetailBanner: FC<ClassDetailBannerProps> = ({ classroom }) => {
  return (
    <div
      className="rounded-3xl p-8 relative overflow-hidden min-h-[140px]"
      style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #f5576c 75%, #4facfe 100%)',
        boxShadow: '0 10px 40px -10px rgba(102, 126, 234, 0.4)',
      }}
    >
      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-white/20 -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-24 h-24 rounded-full bg-white/15 -translate-x-1/2 translate-y-1/2" />
      <div className="absolute top-1/2 right-1/4 w-16 h-16 rounded-full bg-yellow-300/30" />
      <div className="absolute bottom-4 right-8 w-8 h-8 rounded-full bg-white/25" />

      <div className="relative z-10">
        <h1
          className="text-3xl md:text-4xl font-extrabold mb-2 text-white drop-shadow-md"
          style={{ fontFamily: "'Nunito', sans-serif" }}
        >
          {classroom?.className}
        </h1>
        <p className="text-lg text-white/95 font-medium inline-flex items-center gap-2">
          <UserOutlined />
          {classroom?.ownerName}
        </p>
      </div>
    </div>
  );
};
