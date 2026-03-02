export const AssignmentType = {
  QUIZ: 0,
  ESSAY: 1,
} as const;

export type AssignmentType = (typeof AssignmentType)[keyof typeof AssignmentType];
