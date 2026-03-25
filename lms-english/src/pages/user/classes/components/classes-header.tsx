import { Button } from 'antd';
import { BankOutlined, PlusOutlined, TeamOutlined } from '@ant-design/icons';

export const ClassesHeader = ({ onCreate, onJoin }: any) => {
  return (
    <div
      className="rounded-3xl p-6 md:p-8 shadow-lg border-2 border-white/60"
      style={{
        background: 'linear-gradient(135deg, #ffffff 0%, #fef3c7 50%, #fde68a 100%)',
        boxShadow: '0 8px 32px rgba(251, 191, 36, 0.25)',
      }}
    >
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div className="flex items-start gap-4">
          <span className="text-5xl md:text-6xl text-amber-700 select-none" aria-hidden>
            <BankOutlined />
          </span>
          <div>
            <h1
              className="text-3xl md:text-4xl font-bold text-amber-900"
              style={{ fontFamily: "'Nunito', sans-serif" }}
            >
              Lớp học của tớ
            </h1>
            <p className="text-amber-800/90 mt-2 text-base md:text-lg" style={{ fontFamily: "'Nunito', sans-serif" }}>
              Vào lớp, học cùng bạn — vui như đi chơi!
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 shrink-0">
          <Button
            icon={<PlusOutlined />}
            size="large"
            onClick={onCreate}
            className="!rounded-2xl !h-12 !px-6 !font-bold !border-0"
            style={{
              background: 'linear-gradient(135deg, #a78bfa 0%, #7c3aed 100%)',
              color: 'white',
              fontFamily: "'Nunito', sans-serif",
              boxShadow: '0 6px 20px rgba(124, 58, 237, 0.4)',
            }}
          >
            Tạo lớp học
          </Button>
          <Button
            icon={<TeamOutlined />}
            size="large"
            onClick={onJoin}
            className="!rounded-2xl !h-12 !px-6 !font-bold"
            style={{
              background: 'white',
              color: '#0d9488',
              border: '3px solid #5eead4',
              fontFamily: "'Nunito', sans-serif",
              boxShadow: '0 4px 16px rgba(45, 212, 191, 0.25)',
            }}
          >
            Tham gia lớp
          </Button>
        </div>
      </div>
    </div>
  );
};
