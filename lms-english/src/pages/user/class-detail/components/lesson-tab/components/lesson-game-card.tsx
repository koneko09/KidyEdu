import { useState } from 'react';
import dayjs from 'dayjs';
import { Button } from 'antd';
import {
  CalendarOutlined,
  CheckCircleOutlined,
  DeleteOutlined,
  EditOutlined,
  FieldTimeOutlined,
  LoginOutlined,
  PlayCircleOutlined,
  VideoCameraAddOutlined,
} from '@ant-design/icons';
import { LessonStatus } from '@/lib/enums';
import { canJoinLesson, canStartLesson } from '../utils';

const CARD_GRADIENTS = [
  'linear-gradient(135deg, #34d399 0%, #059669 100%)',
  'linear-gradient(135deg, #22d3ee 0%, #0284c7 100%)',
  'linear-gradient(135deg, #a78bfa 0%, #7c3aed 100%)',
  'linear-gradient(135deg, #fbbf24 0%, #ea580c 100%)',
  'linear-gradient(135deg, #fb7185 0%, #db2777 100%)',
  'linear-gradient(135deg, #4ade80 0%, #16a34a 100%)',
];

interface LessonGameCardProps {
  lesson: any;
  classOwnerName?: string;
  lessonOrder: number;
  isClassOwner: boolean;
  onStartMeeting: (lesson: any) => void;
  onJoinMeeting: (lesson: any) => void;
  onEdit: (lesson: any) => void;
  onDelete: (id: string) => void;
}

export const LessonGameCard = ({
  lesson,
  classOwnerName,
  lessonOrder,
  isClassOwner,
  onStartMeeting,
  onJoinMeeting,
  onEdit,
  onDelete,
}: LessonGameCardProps) => {
  const [expanded, setExpanded] = useState(false);
  const gradient = CARD_GRADIENTS[(lessonOrder - 1) % CARD_GRADIENTS.length];

  const status = lesson.status as number;
  const isScheduled = status === LessonStatus.SCHEDULED;
  const isLive = status === LessonStatus.LIVE;
  const isCompleted = status === LessonStatus.COMPLETED;
  const hasValidEndTime = dayjs(lesson?.endTime).isValid() && dayjs(lesson?.endTime).year() > 2000;

  const canStart = canStartLesson(lesson, isClassOwner);
  const canJoin = canJoinLesson(lesson);
  const lessonCreatorName =
    lesson?.ownerName ||
    lesson?.teacherName ||
    lesson?.createdByName ||
    lesson?.creatorName ||
    lesson?.hostName ||
    lesson?.createdByUser?.fullName ||
    lesson?.createdByUser?.name ||
    lesson?.teacher?.fullName ||
    lesson?.teacher?.name ||
    lesson?.owner?.fullName ||
    lesson?.owner?.name ||
    classOwnerName ||
    'Chưa xác định';

  const renderStatusBadge = () => {
    if (isCompleted) {
      return (
        <span
          className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-bold text-amber-900"
          style={{
            background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
            boxShadow: '0 2px 8px rgba(251, 191, 36, 0.45)',
            fontFamily: "'Nunito', sans-serif",
          }}
        >
          <CheckCircleOutlined /> Buổi đã xong!
        </span>
      );
    }
    if (isLive) {
      return (
        <span
          className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-bold text-green-900"
          style={{
            background: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)',
            boxShadow: '0 2px 8px rgba(34, 197, 94, 0.35)',
            fontFamily: "'Nunito', sans-serif",
          }}
        >
          <PlayCircleOutlined /> Đang học — vào ngay!
        </span>
      );
    }
    if (isScheduled) {
      return (
        <span
          className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-bold text-white/95"
          style={{
            background: 'rgba(255,255,255,0.25)',
            backdropFilter: 'blur(8px)',
            fontFamily: "'Nunito', sans-serif",
          }}
        >
          <FieldTimeOutlined /> Sắp tới
        </span>
      );
    }
    return null;
  };

  const renderSubtitle = () => {
    if (isCompleted) {
      return (
        <p className="text-sm mt-1 opacity-95" style={{ fontFamily: "'Nunito', sans-serif" }}>
          Cảm ơn bạn đã tham gia!
        </p>
      );
    }
    if (isLive) {
      return (
        <p className="text-sm mt-1 font-semibold opacity-95" style={{ fontFamily: "'Nunito', sans-serif" }}>
          Phòng đang mở — bấm nút bên phải nhé!
        </p>
      );
    }
    if (isScheduled) {
      return (
        <p className="text-sm mt-1 opacity-90" style={{ fontFamily: "'Nunito', sans-serif" }}>
          {isClassOwner ? 'Bạn có thể mở phòng khi sẵn sàng' : 'Chờ cô thầy mở phòng nhé'}
        </p>
      );
    }
    return null;
  };

  const renderActions = () => {
    if (isCompleted) {
      return null;
    }
    if (isLive && canJoin) {
      return (
        <Button
          size="large"
          type="primary"
          icon={<LoginOutlined />}
          onClick={(e) => {
            e.stopPropagation();
            onJoinMeeting(lesson);
          }}
          className="!rounded-2xl !h-12 !px-6 !font-bold !text-base !border-0"
          style={{
            background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
            color: 'white',
            boxShadow: '0 6px 20px rgba(34, 197, 94, 0.5)',
            fontFamily: "'Nunito', sans-serif",
          }}
        >
          Vào lớp ngay!
        </Button>
      );
    }
    if (isScheduled && isClassOwner && canStart) {
      return (
        <Button
          size="large"
          icon={<VideoCameraAddOutlined />}
          onClick={(e) => {
            e.stopPropagation();
            onStartMeeting(lesson);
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
          Mở phòng học
        </Button>
      );
    }
    if (isScheduled && !isClassOwner) {
      return (
        <div
          className="rounded-2xl px-4 py-3 text-center font-bold text-white/90"
          style={{
            background: 'rgba(255,255,255,0.2)',
            fontFamily: "'Nunito', sans-serif",
          }}
        >
          <span className="inline-flex items-center gap-1">
            <CalendarOutlined />
            Chờ mở cửa...
          </span>
        </div>
      );
    }
    return null;
  };

  return (
    <div
      className="rounded-3xl overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl"
      style={{
        background: gradient,
        boxShadow: '0 10px 40px rgba(0,0,0,0.12)',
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
              {lessonOrder}
            </div>
            <div>
              <h3
                className="text-lg md:text-xl font-bold mb-1"
                style={{
                  textShadow: '0 2px 4px rgba(0,0,0,0.2)',
                  fontFamily: "'Nunito', sans-serif",
                }}
              >
                {lesson.title || 'Buổi học'}
              </h3>
              <div className="flex flex-wrap gap-2 items-center">{renderStatusBadge()}</div>
              {renderSubtitle()}
            </div>
          </div>
          <div className="flex-shrink-0 flex items-center">{renderActions()}</div>
        </div>

        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          className="mt-4 text-sm font-medium opacity-90 hover:opacity-100 underline"
          style={{ fontFamily: "'Nunito', sans-serif" }}
        >
          {expanded ? 'Ẩn giờ học ▲' : 'Xem giờ học ▼'}
        </button>
      </div>

      {expanded && (
        <div className="px-5 md:px-6 pb-5 pt-0" style={{ background: 'rgba(255,255,255,0.2)' }}>
          <div className="rounded-2xl p-4 bg-white/90 text-gray-700 text-sm space-y-2">
            <div>
              <span className="font-semibold text-emerald-700">Bắt đầu: </span>
              {lesson.startTime ? dayjs(lesson.startTime).format('DD/MM/YYYY HH:mm') : '—'}
            </div>
            <div>
              <span className="font-semibold text-sky-700">Người tạo buổi học: </span>
              {lessonCreatorName}
            </div>
            {isCompleted && hasValidEndTime && (
              <div>
                <span className="font-semibold text-violet-700">Kết thúc: </span>
                {lesson.endTime ? dayjs(lesson.endTime).format('DD/MM/YYYY HH:mm') : '—'}
              </div>
            )}
            {isClassOwner && (
              <div className="flex flex-wrap gap-2 mt-3 pt-2 border-t border-gray-200">
                {isScheduled && (
                  <Button
                    type="text"
                    size="small"
                    icon={<EditOutlined />}
                    onClick={() => onEdit(lesson)}
                  >
                    Sửa
                  </Button>
                )}
                <Button
                  type="text"
                  size="small"
                  icon={<VideoCameraAddOutlined />}
                  onClick={() => onStartMeeting(lesson)}
                  disabled={!canStart}
                >
                  Bắt đầu họp
                </Button>
                <Button
                  type="text"
                  size="small"
                  icon={<LoginOutlined />}
                  onClick={() => onJoinMeeting(lesson)}
                  disabled={!canJoin}
                >
                  Tham gia
                </Button>
                <Button
                  type="text"
                  size="small"
                  danger
                  icon={<DeleteOutlined />}
                  onClick={() => onDelete(lesson.id)}
                >
                  Xóa
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
