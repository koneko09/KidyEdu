import type { ReactNode } from 'react';
import type { ColumnType } from 'antd/es/table';
import type { FormProps } from 'antd';
import type { PaginationRequest, PaginationFilter, PaginationModel } from '@/lib/types';

export interface BaseDataTableProps {
  tableName: string;
  apiUrl: string;
  columns: ColumnType<any>[];

  getListMethod?: string;
  onGetListSuccess?: (data: PaginationModel) => void;
  onSearchChange?: (request: PaginationRequest) => void;

  filters?: PaginationFilter[];

  visibleCreate?: boolean;
  visibleEdit?: boolean;
  visibleDelete?: boolean;
  visibleView?: boolean;

  service?: any;
  createMethod?: string;
  updateMethod?: string;
  deleteMethod?: string;
  getByIdMethod?: string;

  formContent?: (record: any | null, mode: 'create' | 'edit' | 'view') => ReactNode;
  formTitle?: string;
  formWidth?: number | string;

  onCreateSuccess?: (data: any) => void;
  onUpdateSuccess?: (data: any) => void;
  onDeleteSuccess?: (id: string) => void;
  onViewRecord?: (record: any) => void;

  initialPaginationRequest?: PaginationRequest;
  extraAction?: (record: any) => ReactNode;
  onFetchDataReady?: (fetchFn: () => void) => void;
  className?: string;
  tableClassName?: string;
  /** Extra props forwarded directly to the Ant Design <Form> inside the modal. */
  formProps?: Omit<FormProps, 'form' | 'layout' | 'disabled'>;
  /** Chuyển đổi form values trước khi gửi request (ví dụ: chuyển sang FormData khi có file). */
  transformBeforeSubmit?: (
    values: Record<string, any>,
    mode: 'create' | 'edit'
  ) => any | Promise<any>;
}
