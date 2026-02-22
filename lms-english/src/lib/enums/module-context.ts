export const ModuleContext = {
  ADMIN: 1,
  USER: 2,
  CLASS: 3,
} as const;

export type ModuleContext = (typeof ModuleContext)[keyof typeof ModuleContext];

export const ModuleContextLabels: Record<any, any> = {
  [ModuleContext.ADMIN]: 'Quản trị',
  [ModuleContext.USER]: 'Người dùng',
  [ModuleContext.CLASS]: 'Lớp học',
} as const;

export const ModuleContextOptions = [
  { value: ModuleContext.ADMIN, label: ModuleContextLabels[ModuleContext.ADMIN] },
  { value: ModuleContext.USER, label: ModuleContextLabels[ModuleContext.USER] },
  { value: ModuleContext.CLASS, label: ModuleContextLabels[ModuleContext.CLASS] },
];
