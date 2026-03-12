export const LessonType = {
  INSTANT: 0,
  SCHEDULED: 1,
} as const;

export type LessonType = (typeof LessonType)[keyof typeof LessonType];

export const LessonStatus = {
  SCHEDULED: 0,
  LIVE: 1,
  COMPLETED: 2,
} as const;

export type LessonStatus = (typeof LessonStatus)[keyof typeof LessonStatus];
