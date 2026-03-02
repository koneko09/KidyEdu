export const ClassListType = {
  OWNER: 0,
  JOIN: 1,
} as const;
export type ClassListType = (typeof ClassListType)[keyof typeof ClassListType];

export const JoinType = {
  AUTO_APPROVE: 0,
  REQUIRE_APPROVAL: 1,
} as const;

export type JoinType = (typeof JoinType)[keyof typeof JoinType];
