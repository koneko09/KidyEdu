import { Button, Dropdown, Tooltip } from 'antd';
import { ClockCircleOutlined, CopyOutlined, KeyOutlined, MoreOutlined } from '@ant-design/icons';
import { notificationService } from '@/api/service';

export const JoinCodePanel = ({ joinCode, menuItems }: any) => {
  const handleCopyJoinCode = async () => {
    if (!joinCode) return;
    try {
      await navigator.clipboard.writeText(String(joinCode));
      notificationService.success('Đã sao chép mã lớp');
    } catch {
      notificationService.warning('Không thể sao chép mã lớp');
    }
  };

  return (
    <div className="space-y-5 lg:col-span-1">
      <div
        className="text-white rounded-3xl p-6 shadow-lg relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
          boxShadow: '0 8px 32px rgba(102, 126, 234, 0.25)',
        }}
      >
        <div className="absolute top-0 right-0 w-20 h-20 rounded-full bg-white/10 -translate-y-1/2 translate-x-1/2" />
        <div className="relative z-10">
          <div className="flex items-center justify-between gap-4 mb-4">
            <span className="text-lg font-bold" style={{ fontFamily: "'Nunito', sans-serif" }}>
              <span className="inline-flex items-center gap-2">
                <KeyOutlined />
                Mã lớp
              </span>
            </span>
            <Dropdown menu={{ items: menuItems }} placement="bottom">
              <Button icon={<MoreOutlined />} className="!border-white/40 !text-white !bg-white/15 hover:!bg-white/25 !rounded-full" />
            </Dropdown>
          </div>
          <div className="flex items-center justify-between rounded-2xl bg-white/20 backdrop-blur p-4">
            <span
              className="text-xl tracking-widest font-bold"
              style={{ fontFamily: "'Nunito', monospace" }}
            >
              {joinCode || '---'}
            </span>
            <Tooltip title="Sao chép mã lớp">
              <Button
                type="text"
                icon={<CopyOutlined />}
                className="!text-white hover:!bg-white/20 !rounded-full"
                onClick={() => void handleCopyJoinCode()}
                disabled={!joinCode}
              />
            </Tooltip>
          </div>
        </div>
      </div>

      <div
        className="rounded-3xl p-6 border-2 border-amber-200/60"
        style={{ background: 'linear-gradient(180deg, #fef9c3 0%, #fef3c7 100%)' }}
      >
        <div className="text-base font-bold text-amber-800 mb-2" style={{ fontFamily: "'Nunito', sans-serif" }}>
          <span className="inline-flex items-center gap-2">
            <ClockCircleOutlined />
            Sắp đến hạn
          </span>
        </div>
        <p className="text-sm text-amber-700/80 leading-6">Không có bài tập nào sắp đến hạn</p>
      </div>
    </div>
  );
};
