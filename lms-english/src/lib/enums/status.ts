// CommonStatus - Object + as const
export const CommonStatus = {
  INACTIVE: 0,
  ACTIVE: 1,
} as const;

export type CommonStatus = (typeof CommonStatus)[keyof typeof CommonStatus];

export const ModuleStatus = {
  DISNABLE: 0,
  ENABLE: 1,
} as const;

export type ModuleStatus = (typeof ModuleStatus)[keyof typeof ModuleStatus];

// UserStatus - Object + as const
export const UserStatus = {
  LOCK: 0,
  ACTIVE: 1,
} as const;

export type UserStatus = (typeof UserStatus)[keyof typeof UserStatus];

export const ClassStatus = {
  OPEN: 1,
  CLOSED: 0,
} as const;

export type ClassStatus = (typeof ClassStatus)[keyof typeof ClassStatus];

// Gender - Object + as const
export const Gender = {
  UNKNOWN: 0,
  MALE: 1,
  FEMALE: 2,
  OTHER: 3,
} as const;

export type Gender = (typeof Gender)[keyof typeof Gender];

// Label mappings for display
export const CommonStatusLabels = {
  [CommonStatus.INACTIVE]: 'Ngừng hoạt động',
  [CommonStatus.ACTIVE]: 'Hoạt động',
} as const;

export const UserStatusLabels = {
  [UserStatus.LOCK]: 'Khóa',
  [UserStatus.ACTIVE]: 'Hoạt động',
} as const;

export const GenderLabels = {
  [Gender.UNKNOWN]: 'Không xác định',
  [Gender.MALE]: 'Nam',
  [Gender.FEMALE]: 'Nữ',
  [Gender.OTHER]: 'Khác',
} as const;

export const QuizSessionStatus = {
  Scheduled: 0,
  Lobby: 1,
  Running: 2,
  Paused: 3,
  Ended: 4,
  Cancelled: 5,
} as const;
export type QuizSessionStatus = (typeof QuizSessionStatus)[keyof typeof QuizSessionStatus];
