import type { ColumnType } from 'antd/es/table';
import { BaseDataTable } from '@/components/base-data-table';
import { ENDPOINTS } from '@/api/endpoint';
import type { PaginationFilter } from '@/lib/types';
import { FilterType } from '@/lib/enums/filter';
import dayjs from 'dayjs';

export const AdminActionLogsPage = () => {
  return (
    <div className="p-6 bg-white rounded shadow ">
      <h1 className="text-2xl font-bold mb-6">Nhật ký hoạt động</h1>
      <BaseDataTable
        tableName="nhật ký hoạt động"
        apiUrl={ENDPOINTS.API_ACTION_LOG}
        columns={columns}
        filters={filters}
        visibleCreate={false}
        visibleEdit={false}
        visibleDelete={false}
        visibleView={true}
        initialPaginationRequest={{
          pageIndex: 1,
          pageSize: 20,
          orderByColumn: 'CreatedDate',
          orderByType: 'DESC',
        }}
      />
    </div>
  );
};

// Columns definition
const columns: ColumnType<any>[] = [
  {
    title: 'Tiêu đề',
    dataIndex: 'title',
    key: 'title',
    width: 250,
  },
  {
    title: 'Mô tả',
    dataIndex: 'description',
    key: 'description',
    width: 350,
    ellipsis: true,
  },
  {
    title: 'Ngày tạo',
    dataIndex: 'createdDate',
    key: 'createdDate',
    width: 180,
    render: (date: string) => (date ? dayjs(date).format('DD/MM/YYYY HH:mm:ss') : ''),
    sorter: true,
  },
  {
    title: 'Người tạo',
    dataIndex: 'createdBy',
    key: 'createdBy',
    width: 200,
    render: (createdBy?: string) => createdBy || 'Hệ thống',
  },
];

// Filter configuration
const filters: PaginationFilter[] = [
  {
    filterFields: ['Title', 'Description'],
    condition: '==',
    filterType: FilterType.INPUT,
    title: 'Tìm kiếm',
    placeholder: 'Tìm theo tiêu đề, mô tả...',
    className: 'w-[350px]',
  },
];
