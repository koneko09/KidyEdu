import { Button } from 'antd';
import {
  BookOutlined,
  CalendarOutlined,
  CheckCircleOutlined,
  DeleteOutlined,
  EditOutlined,
  FieldTimeOutlined,
  FlagOutlined,
  RocketOutlined,
  SendOutlined,
  SmileOutlined,
  TrophyOutlined,
} from '@ant-design/icons';
import { QuizSessionStatus } from '@/lib/enums/status';

const FONT_FREDOKA = `'Nunito', sans-serif`;

const CARD_GRADIENTS = [
  'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
  'linear-gradient(135deg, #a78bfa 0%, #7c3aed 100%)',
  'linear-gradient(135deg, #34d399 0%, #059669 100%)',
  'linear-gradient(135deg, #f472b6 0%, #db2777 100%)',
  'linear-gradient(135deg, #38bdf8 0%, #0284c7 100%)',
  'linear-gradient(135deg, #fb923c 0%, #ea580c 100%)',
];

type Props = {
  record: any;
  index: number;
  canManage: boolean;
  assigningId: string | null;
  completed: boolean;
  onAssign: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onPrimary: () => void;
};

export const AssignmentGameCard = ({
  record,
  index,
  canManage,
  assigningId,
  completed,
  onAssign,
  onEdit,
  onDelete,
  onPrimary,
}: Props) => {
  const title = record?.title || 'Bài tập chưa đặt tên';
  const nq = Number(record?.totalQuestions ?? 0);
  const status = Number(record?.status);
  const assigned = !!record?.assignedAt;
  const gradient = CARD_GRADIENTS[index % CARD_GRADIENTS.length];

  const statusBadge = () => {
    switch (status) {
      case QuizSessionStatus.Scheduled:
        return (
          <span
            className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold text-violet-900"
            style={{
              background: 'rgba(255,255,255,0.85)',
              fontFamily: FONT_FREDOKA,
            }}
          >
            <CalendarOutlined /> Đã lên lịch
          </span>
        );
      case QuizSessionStatus.Lobby:
        return (
          <span
            className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold text-sky-900"
            style={{
              background: 'linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%)',
              fontFamily: FONT_FREDOKA,
            }}
          >
            <FieldTimeOutlined /> Đang mở
          </span>
        );
      case QuizSessionStatus.Running:
        return (
          <span
            className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold text-green-900"
            style={{
              background: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)',
              fontFamily: FONT_FREDOKA,
            }}
          >
            <EditOutlined /> Đang làm
          </span>
        );
      case QuizSessionStatus.Ended:
        return (
          <span
            className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold text-amber-900"
            style={{
              background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
              fontFamily: FONT_FREDOKA,
            }}
          >
            <FlagOutlined /> Đã kết thúc
          </span>
        );
      default:
        return (
          <span className="text-xs font-bold text-white/90" style={{ fontFamily: FONT_FREDOKA }}>
            <SmileOutlined /> Khác
          </span>
        );
    }
  };

  const assignBadge = () =>
    assigned ? (
      <span
        className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold text-emerald-900"
        style={{
          background: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)',
          boxShadow: '0 2px 8px rgba(16, 185, 129, 0.35)',
          fontFamily: FONT_FREDOKA,
        }}
      >
        <CheckCircleOutlined /> Đã giao
      </span>
    ) : (
      <span
        className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold text-gray-700"
        style={{
          background: 'rgba(255,255,255,0.75)',
          fontFamily: FONT_FREDOKA,
        }}
      >
        <FieldTimeOutlined /> Chưa giao
      </span>
    );

  const primaryLabel = canManage ? 'Xem link làm bài' : completed ? 'Xem chi tiết' : 'Làm bài ngay!';
  const PrimaryIcon = completed ? TrophyOutlined : RocketOutlined;

  return (
    <div
      className="group rounded-3xl overflow-hidden transition-all duration-300 hover:shadow-2xl"
      style={{
        background: gradient,
        boxShadow: '0 12px 36px rgba(0,0,0,0.14)',
      }}
    >
      <div className="relative p-5 md:p-6">
        <div
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"
          style={{
            background:
              'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.35) 0%, transparent 45%), radial-gradient(circle at 80% 80%, rgba(255,255,255,0.2) 0%, transparent 40%)',
          }}
        />

        {/* Cột dọc rõ ràng: không dùng flex-row giữa tiêu đề và nút (tránh chồng lấn) */}
        <div className="relative flex flex-col gap-4">
          {/* Khối 1: icon + tiêu đề + badge */}
          <div className="flex gap-4 items-start min-w-0">
            <div
              className="flex-shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-lg border-2 border-white/40"
              style={{
                background: 'rgba(255,255,255,0.25)',
                backdropFilter: 'blur(8px)',
              }}
              aria-hidden
            >
              <BookOutlined />
            </div>
            <div className="min-w-0 flex-1 space-y-2">
              <h3
                className="text-lg md:text-xl font-bold text-white break-words"
                style={{
                  textShadow: '0 2px 6px rgba(0,0,0,0.2)',
                  fontFamily: FONT_FREDOKA,
                }}
              >
                {title}
              </h3>
              <p className="text-white/90 text-sm font-semibold" style={{ fontFamily: FONT_FREDOKA }}>
                {nq} câu hỏi{nq === 1 ? '' : ' thú vị'}
              </p>
              <div className="flex flex-wrap gap-2 items-center">
                {statusBadge()}
                {canManage && assignBadge()}
              </div>
              {!canManage && assigned && (
                <p className="text-xs text-white/90 font-medium pt-1" style={{ fontFamily: FONT_FREDOKA }}>
                  <span className="inline-flex items-center gap-1">
                    <SmileOutlined />
                    Cô thầy đã gửi bài cho bạn!
                  </span>
                </p>
              )}
            </div>
          </div>

          {/* Khối 2: nút — full width, xếp chồng; giáo viên có hàng nút phụ riêng */}
          <div
            className="flex flex-col gap-3 w-full pt-3 mt-1 border-t border-white/25"
            style={{ isolation: 'isolate' }}
          >
            <Button
              size="large"
              icon={<PrimaryIcon />}
              onClick={onPrimary}
              block
              className="!rounded-2xl !h-12 !font-bold !border-0 !text-violet-900 !max-w-full"
              style={{
                background: 'linear-gradient(180deg, #ffffff 0%, #f5f3ff 100%)',
                boxShadow: '0 8px 24px rgba(0,0,0,0.18)',
                fontFamily: FONT_FREDOKA,
              }}
            >
              {primaryLabel}
            </Button>

            {canManage && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 w-full">
                <Button
                  size="middle"
                  icon={<SendOutlined />}
                  loading={assigningId === String(record?.id)}
                  disabled={assigned}
                  onClick={onAssign}
                  className="!rounded-xl !font-bold !border-white/80 !w-full"
                  style={{
                    background: assigned ? 'rgba(255,255,255,0.35)' : 'rgba(255,255,255,0.95)',
                    color: '#065f46',
                    fontFamily: FONT_FREDOKA,
                  }}
                >
                  Giao bài
                </Button>
                <Button
                  size="middle"
                  icon={<EditOutlined />}
                  onClick={onEdit}
                  className="!rounded-xl !font-bold !w-full"
                  style={{
                    background: 'rgba(255,255,255,0.9)',
                    fontFamily: FONT_FREDOKA,
                  }}
                >
                  Sửa
                </Button>
                <Button
                  size="middle"
                  danger
                  icon={<DeleteOutlined />}
                  onClick={onDelete}
                  className="!rounded-xl !font-bold !w-full"
                  style={{ fontFamily: FONT_FREDOKA }}
                >
                  Xóa
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
