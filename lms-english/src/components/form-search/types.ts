import type { PaginationRequest, PaginationFilter } from '@/lib/types';

export interface FormSearchProps {
  filters: PaginationFilter[];
  onSearch: (request: PaginationRequest) => void;
  initialValues?: PaginationRequest;
  className?: string;
  formClassName?: string;
  debounceMs?: number;
  resetKey?: string | number;
  containerClassName?: string;
  gap?: string;
  itemClassName?: string;
  itemMinWidth?: string;
  itemMaxWidth?: string;
  itemFlex?: string;
}
