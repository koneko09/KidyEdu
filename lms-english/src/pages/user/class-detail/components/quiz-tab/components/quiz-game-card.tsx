import { useState } from 'react';
import { Button } from 'antd';
import {
  BarChartOutlined,
  CheckCircleOutlined,
  DeleteOutlined,
  EditOutlined,
  EyeOutlined,
  FieldTimeOutlined,
  RocketOutlined,
  PlayCircleOutlined,
  SolutionOutlined,
  TrophyOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { QuizSessionStatus } from '@/lib/enums/status';
import { QuizSessionMode } from '@/lib/enums';

const CARD_GRADIENTS = [
  'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
  'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
  'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
  'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
];

interface QuizGameCardProps {
  item: any;
  quizOrder: number;
  completedSessionIds: Set<string>;
  canManage: boolean;
  onView: (item: any) => void;
  onEdit?: (item: any) => void;
  onDelete?: (id: string) => void;
  onJoin: (item: any) => void;
  onStart?: (item: any) => void;
  onViewStats?: (item: any) => void;
  onViewMyResults?: (item: any) => void;
  onOpenLobby?: (item: any) => void;
}

export const QuizGameCard = ({
  item,
  quizOrder,
  completedSessionIds,
  canManage,
  onView,
  onEdit,
  onDelete,
  onJoin,
  onStart,
  onViewStats,
  onViewMyResults,
  onOpenLobby,
}: QuizGameCardProps) => {
  const [expanded, setExpanded] = useState(false);
  const gradient = CARD_GRADIENTS[(quizOrder - 1) % CARD_GRADIENTS.length];

  const isLobby = item.status === QuizSessionStatus.Lobby;
  const isScheduled = item.status === QuizSessionStatus.Scheduled;
  const isRunning = item.status === QuizSessionStatus.Running;
  const isEnded = item.status === QuizSessionStatus.Ended;
  const isPractice = item.mode === QuizSessionMode.PRACTICE;
  const hasCompleted = completedSessionIds?.has?.(String(item?.id));

  const renderStatusBadge = () => {
    if (isEnded) {
      if (hasCompleted) {
        return (
          <span
            className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-bold text-amber-800"
            style={{
              background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
              boxShadow: '0 2px 8px rgba(251, 191, 36, 0.4)',
              fontFamily: "'Nunito', sans-serif",
            }}
          >
            <TrophyOutlined /> Hoàn thành!
          </span>
        );
      }
      return (
        <span
          className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium text-gray-600"
          style={{
            background: 'rgba(255,255,255,0.7)',
            fontFamily: "'Nunito', sans-serif",
          }}
        >
          Đã kết thúc
        </span>
      );
    }
    if (isLobby || isRunning) {
      return (
        <span
          className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-bold text-green-800"
          style={{
            background: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)',
            boxShadow: '0 2px 8px rgba(34, 197, 94, 0.3)',
            fontFamily: "'Nunito', sans-serif",
          }}
        >
          <RocketOutlined /> {isRunning ? 'Đang chơi!' : 'Vào phòng ngay!'}
        </span>
      );
    }
    if (isScheduled && isPractice && !canManage) {
      return (
        <span
          className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-bold text-blue-800"
          style={{
            background: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)',
            boxShadow: '0 2px 8px rgba(59, 130, 246, 0.3)',
            fontFamily: "'Nunito', sans-serif",
          }}
        >
          <PlayCircleOutlined /> Sẵn sàng chơi!
        </span>
      );
    }
    if (isScheduled && canManage) {
      return (
        <span
          className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium text-violet-800"
          style={{
            background: 'rgba(255,255,255,0.8)',
            fontFamily: "'Nunito', sans-serif",
          }}
        >
          Đã lên lịch
        </span>
      );
    }
    return null;
  };

  const renderActionButton = () => {
    if (isLobby) {
      if (canManage) {
        return (
          <Button
            size="large"
            icon={<PlayCircleOutlined />}
            onClick={(e) => {
              e.stopPropagation();
              onStart?.(item);
            }}
            className="!rounded-2xl !h-12 !px-6 !font-bold !text-base !border-0"
            style={{
              background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
              color: 'white',
              boxShadow: '0 6px 20px rgba(16, 185, 129, 0.5)',
              fontFamily: "'Fredoka', sans-serif",
            }}
          >
            Host ngay
          </Button>
        );
      }
      return (
        <Button
          size="large"
          icon={<PlayCircleOutlined />}
          onClick={(e) => {
            e.stopPropagation();
            onJoin(item);
          }}
          className="!rounded-2xl !h-12 !px-6 !font-bold !text-base"
          style={{
            background: 'white',
            color: '#059669',
            border: '3px solid white',
            boxShadow: '0 4px 15px rgba(0,0,0,0.15)',
            fontFamily: "'Nunito', sans-serif",
          }}
        >
          {isPractice ? 'Chơi ngay!' : 'Vào phòng'}
        </Button>
      );
    }
    if (isRunning) {
      if (!isPractice || !canManage) {
        return (
          <Button
            size="large"
            type="primary"
            icon={<PlayCircleOutlined />}
            onClick={(e) => {
              e.stopPropagation();
              onJoin(item);
            }}
            className="!rounded-2xl !h-12 !px-6 !font-bold !text-base !bg-green-500 !border-0"
            style={{
              boxShadow: '0 6px 20px rgba(34, 197, 94, 0.5)',
              fontFamily: "'Nunito', sans-serif",
            }}
          >
            Tham gia ngay!
          </Button>
        );
      }
    }
    if (isScheduled) {
      if (isPractice && !canManage) {
        return (
          <Button
            size="large"
            icon={<PlayCircleOutlined />}
            onClick={(e) => {
              e.stopPropagation();
              onJoin(item);
            }}
            className="!rounded-2xl !h-12 !px-6 !font-bold !text-base"
            style={{
              background: 'white',
              color: '#6366f1',
              border: '3px solid white',
              boxShadow: '0 4px 15px rgba(0,0,0,0.15)',
              fontFamily: "'Nunito', sans-serif",
            }}
          >
            Làm bài
          </Button>
        );
      }
      if (canManage) {
        return (
          <Button
            size="large"
            icon={<PlayCircleOutlined />}
            onClick={(e) => {
              e.stopPropagation();
              onOpenLobby?.(item);
            }}
            className="!rounded-2xl !h-12 !px-6 !font-bold !text-base !bg-green-600 !border-0"
            style={{
              color: 'white',
              boxShadow: '0 6px 20px rgba(34, 197, 94, 0.5)',
              fontFamily: "'Nunito', sans-serif",
            }}
          >
            Tạo phòng
          </Button>
        );
      }
    }
    if (isEnded) {
      if (canManage) {
        return (
          <Button
            size="large"
            icon={<BarChartOutlined />}
            onClick={(e) => {
              e.stopPropagation();
              onViewStats?.(item);
            }}
            className="!rounded-2xl !h-12 !px-6 !font-bold !text-base"
            style={{
              background: 'white',
              color: '#7c3aed',
              border: '3px solid white',
              boxShadow: '0 4px 15px rgba(0,0,0,0.15)',
              fontFamily: "'Fredoka', sans-serif",
            }}
          >
            Xem thống kê
          </Button>
        );
      }
      if (hasCompleted) {
        return (
          <Button
            size="large"
            icon={<SolutionOutlined />}
            onClick={(e) => {
              e.stopPropagation();
              onViewMyResults?.(item);
            }}
            className="!rounded-2xl !h-12 !px-6 !font-bold !text-base !border-0"
            style={{
              background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
              color: 'white',
              boxShadow: '0 6px 20px rgba(251, 191, 36, 0.5)',
              fontFamily: "'Nunito', sans-serif",
            }}
          >
            <span className="inline-flex items-center gap-1">
              <TrophyOutlined />
              Xem huy chương
            </span>
          </Button>
        );
      }
    }
    return null;
  };

  return (
    <div
      className="rounded-3xl overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl cursor-default"
      style={{
        background: gradient,
        boxShadow: '0 10px 40px rgba(0,0,0,0.15)',
      }}
    >
      <div className="p-5 md:p-6 text-white relative">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-start gap-4">
            <div
              className="flex-shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center font-black text-2xl"
              style={{
                background: 'rgba(255,255,255,0.3)',
                backdropFilter: 'blur(8px)',
                fontFamily: "'Nunito', sans-serif",
              }}
            >
              {quizOrder}
            </div>
            <div>
              <h3
                className="text-lg md:text-xl font-bold mb-1"
                style={{
                  textShadow: '0 2px 4px rgba(0,0,0,0.2)',
                  fontFamily: "'Nunito', sans-serif",
                }}
              >
                {item.title || 'Quiz chưa có tiêu đề'}
              </h3>
              <div className="flex flex-wrap gap-2 items-center">{renderStatusBadge()}</div>
              {item.totalQuestions != null && (
                <p className="text-sm mt-1 opacity-90">
                  {item.totalQuestions} câu hỏi
                </p>
              )}
            </div>
          </div>
          <div className="flex-shrink-0">{renderActionButton()}</div>
        </div>

        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          className="mt-4 text-sm font-medium opacity-90 hover:opacity-100 underline"
          style={{ fontFamily: "'Nunito', sans-serif" }}
        >
          {expanded ? 'Ẩn chi tiết ▲' : 'Xem chi tiết ▼'}
        </button>
      </div>

      {expanded && (
        <div
          className="px-5 md:px-6 pb-5 pt-0"
          style={{ background: 'rgba(255,255,255,0.25)' }}
        >
          <div className="rounded-2xl p-4 bg-white/90 text-gray-700 text-sm space-y-2">
            {item.startedAt && (
              <div>Bắt đầu: {new Date(item.startedAt).toLocaleString('vi-VN')}</div>
            )}
            {item.endedAt && (
              <div>Kết thúc: {new Date(item.endedAt).toLocaleString('vi-VN')}</div>
            )}
            <div className="flex flex-wrap gap-2 mt-3">
              <Button
                type="text"
                size="small"
                icon={<EyeOutlined />}
                onClick={() => onView(item)}
              >
                Xem chi tiết
              </Button>
              {canManage && onEdit && onDelete && (
                <>
                  <Button
                    type="text"
                    size="small"
                    icon={<EditOutlined />}
                    onClick={() => onEdit(item)}
                  >
                    Sửa
                  </Button>
                  <Button
                    type="text"
                    size="small"
                    danger
                    icon={<DeleteOutlined />}
                    onClick={() => onDelete(item.id)}
                  >
                    Xóa
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
