export const QuizSessionMode = {
  LIVE: 0,
  PRACTICE: 1,
} as const;

export type QuizSessionMode = (typeof QuizSessionMode)[keyof typeof QuizSessionMode];
export const QuizSessionStartMode = {
  MANUAL: 0,
  AUTO: 1,
} as const;

export type QuizSessionStartMode = (typeof QuizSessionStartMode)[keyof typeof QuizSessionStartMode];
