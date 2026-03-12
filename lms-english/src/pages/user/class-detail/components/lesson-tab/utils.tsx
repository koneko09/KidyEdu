import dayjs from 'dayjs';
import { Button, Space, Tag, type CollapseProps } from 'antd';
import {
  DeleteOutlined,
  EditOutlined,
  LoginOutlined,
  VideoCameraAddOutlined,
} from '@ant-design/icons';
import { LessonStatus, LessonType } from '@/lib/enums';

export const LESSON_TYPE_OPTIONS = [
  { label: 'Tức thì', value: LessonType.INSTANT },
  { label: 'Lên lịch', value: LessonType.SCHEDULED },
];

const LESSON_STATUS_MAPPING = {
  [LessonStatus.SCHEDULED]: {
    color: 'gold',
    label: 'Đã lên lịch',
  },
  [LessonStatus.LIVE]: {
    color: 'green',
    label: 'Đang diễn ra',
  },
  [LessonStatus.COMPLETED]: {
    color: 'default',
    label: 'Đã hoàn thành',
  },
} as const;

export const canJoinLesson = (lesson: any) => {
  if (!lesson) {
    return false;
  }

  return lesson.status === LessonStatus.LIVE;
};

export const canStartLesson = (lesson: any, isClassOwner: boolean) => {
  if (!isClassOwner || !lesson) {
    return false;
  }

  return lesson.status === LessonStatus.SCHEDULED;
};

export const buildLessonCollapseItems = ({
  lessons,
  requestSnapshot,
  isClassOwner,
  onStartMeeting,
  onJoinMeeting,
  onEdit,
  onDelete,
}: any): CollapseProps['items'] => {
  const startIndex =
    ((requestSnapshot?.pageIndex || 1) - 1) * (requestSnapshot?.pageSize || 20) + 1;

  return lessons.map((lesson: any, index: number) => ({
    key: lesson.id,
    label: (
      <div className="flex justify-between items-center w-full gap-4">
        <strong>{`Buổi ${startIndex + index}: ${lesson.title || 'Chưa đặt tiêu đề'}`}</strong>
        <Space>
          <Tag
            color={
              LESSON_STATUS_MAPPING[lesson.status as keyof typeof LESSON_STATUS_MAPPING]?.color ||
              'default'
            }
          >
            {LESSON_STATUS_MAPPING[lesson.status as keyof typeof LESSON_STATUS_MAPPING]?.label ||
              'Không xác định'}
          </Tag>
          <Tag color="blue">
            Bắt đầu: {lesson.startTime ? dayjs(lesson.startTime).format('DD/MM/YYYY HH:mm') : '-'}
          </Tag>
          <Tag color="purple">
            Kết thúc: {lesson.endTime ? dayjs(lesson.endTime).format('DD/MM/YYYY HH:mm') : '-'}
          </Tag>
        </Space>
      </div>
    ),
    children: (
      <div className="flex flex-wrap justify-end items-center gap-3">
        <Space>
          <Button
            type="text"
            icon={<VideoCameraAddOutlined />}
            onClick={() => onStartMeeting(lesson)}
            disabled={!canStartLesson(lesson, isClassOwner)}
          >
            Bắt đầu họp
          </Button>
          <Button
            type="text"
            icon={<LoginOutlined />}
            onClick={() => onJoinMeeting(lesson)}
            disabled={!canJoinLesson(lesson)}
          >
            Tham gia
          </Button>
          {lesson.status === LessonStatus.SCHEDULED && (
            <>
              <Button type="text" icon={<EditOutlined />} onClick={() => onEdit(lesson)}>
                Sửa
              </Button>
              <Button
                type="text"
                danger
                icon={<DeleteOutlined />}
                onClick={() => onDelete(lesson.id)}
              >
                Xóa
              </Button>
            </>
          )}
        </Space>
      </div>
    ),
  }));
};

export const buildLessonSavePayload = ({ classId, values }: { classId: string; values: any }) => {
  const isScheduled = values.type === LessonType.SCHEDULED;
  const scheduledDate = isScheduled ? values.scheduledDate : dayjs();

  return {
    classId,
    title: values.title,
    type: values.type,
    scheduledDate: scheduledDate.toISOString(),
  };
};
