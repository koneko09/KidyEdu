import { FilterOperator, FilterType } from '@/lib/enums/filter';
import type { PaginationFilter } from '@/lib/types';

export const quizFilters: PaginationFilter[] = [
  {
    filterFields: ['Title'],
    condition: FilterOperator.EQUALS,
    filterType: FilterType.INPUT,
    title: 'Tìm kiếm',
    placeholder: 'Nhập tiêu đề quiz...',
    className: 'w-[350px]',
  },
];
