import type { PaginationRequest, PaginationFilter } from '@/lib/types';
import { FilterType } from '@/lib/enums/filter';

export function formatFilterValue(filter: PaginationFilter, value: any): any {
  if (value === undefined || value === null || value === '') return null;

  if (filter.filterType === FilterType.DATE_RANGE_PICKER) {
    if (Array.isArray(value) && value.length === 2) {
      return { from: value[0], to: value[1] };
    }
    return null;
  }

  if (filter.filterType === FilterType.DATE_PICKER) return value;

  if (filter.filterType === FilterType.CHECKBOX) return Boolean(value);

  if (filter.filterType === FilterType.NUMBER) {
    const num = Number(value);
    return isNaN(num) ? null : num;
  }

  return value;
}

export function buildSearchRequest(
  values: Record<string, any>,
  filters: PaginationFilter[],
  initialValues?: PaginationRequest
): PaginationRequest {
  const activeFilters: PaginationFilter[] = [];

  filters.forEach((filter, index) => {
    const rawValue = values[`filter_${index}`];
    const formattedValue = formatFilterValue(filter, rawValue);
    if (formattedValue !== null && formattedValue !== undefined) {
      activeFilters.push({
        filterFields: filter.filterFields,
        value: formattedValue,
        condition: filter.condition,
        filterType: filter.filterType,
      });
    }
  });

  return {
    filters: activeFilters.length > 0 ? activeFilters : undefined,
    pageIndex: initialValues?.pageIndex || 1,
    pageSize: initialValues?.pageSize || 20,
    orderByColumn: initialValues?.orderByColumn,
    orderByType: initialValues?.orderByType,
  };
}
