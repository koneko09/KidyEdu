import dayjs from 'dayjs';
import { LessonStatus, LessonType } from '@/lib/enums';

export const LESSON_TYPE_OPTIONS = [
  { label: 'Tức thì', value: LessonType.INSTANT },
  { label: 'Lên lịch', value: LessonType.SCHEDULED },
];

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
