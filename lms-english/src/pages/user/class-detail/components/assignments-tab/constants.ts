import { FilterOperator, FilterType } from '@/lib/enums/filter';
import { AssignmentType } from '@/lib/enums/assignment';
import type { PaginationFilter } from '@/lib/types';

export const ASSIGNMENT_TYPE_OPTIONS = [
  { value: AssignmentType.QUIZ, label: 'Trắc nghiệm' },
  { value: AssignmentType.ESSAY, label: 'Tự luận' },
];

export const AssignmentTypeMeta: Record<number, { text: string; color: string }> = {
  [AssignmentType.QUIZ]: { text: 'Trắc nghiệm', color: 'blue' },
  [AssignmentType.ESSAY]: { text: 'Tự luận', color: 'green' },
};

export const assignmentFilters: PaginationFilter[] = [
  {
    filterFields: ['Title'],
    condition: FilterOperator.EQUALS,
    filterType: FilterType.INPUT,
    title: 'Tìm kiếm',
    placeholder: 'Nhập tiêu đề bài tập...',
    className: 'w-[350px]',
  },
];
