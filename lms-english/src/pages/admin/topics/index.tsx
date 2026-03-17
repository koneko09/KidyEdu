import { Form, Input, Select, Tag } from 'antd';
import type { ColumnType } from 'antd/es/table';
import { BaseDataTable } from '@/components/base-data-table';
import { ENDPOINTS } from '@/api/endpoint';
import type { PaginationFilter } from '@/lib/types';
import { FilterType } from '@/lib/enums/filter';
import { CommonStatus, CommonStatusLabels } from '@/lib/enums/status';
import { CommonStatusOptions } from '@/lib/constants';
import dayjs from 'dayjs';

export const AdminTopicsPage = () => {
  const columns: ColumnType<any>[] = [
    { title: 'Mã chủ đề', dataIndex: 'code', key: 'code', width: 150 },
    { title: 'Tên chủ đề', dataIndex: 'name', key: 'name', width: 250 },
    {
      title: 'Mô tả', dataIndex: 'description', key: 'description',
      ellipsis: true,
    },
    {
      title: 'Trạng thái', dataIndex: 'status', key: 'status', width: 130,
      render: (status?: number) => {
        const color = status === CommonStatus.ACTIVE ? 'green' : 'red';
        return <Tag color={color}>{CommonStatusLabels[status as CommonStatus]}</Tag>;
      },
    },
    {
      title: 'Ngày tạo', dataIndex: 'createdDate', key: 'createdDate', width: 160,
      render: (date: string) => (date ? dayjs(date).format('DD/MM/YYYY HH:mm') : ''),
    },
  ];

  const filters: PaginationFilter[] = [
    {
      filterFields: ['Name', 'Code'],
      condition: '==',
      filterType: FilterType.INPUT,
      title: 'Tìm kiếm',
      placeholder: 'Tìm theo tên, mã chủ đề...',
      className: 'w-[350px]',
    },
  ];

  const formContent = (_record: any, _mode: 'create' | 'edit' | 'view') => (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Form.Item
          name="code"
          label="Mã chủ đề"
          rules={[{ required: true, message: 'Vui lòng nhập mã chủ đề' }]}
        >
          <Input placeholder="Nhập mã chủ đề" />
        </Form.Item>
        <Form.Item
          name="name"
          label="Tên chủ đề"
          rules={[{ required: true, message: 'Vui lòng nhập tên chủ đề' }]}
        >
          <Input placeholder="Nhập tên chủ đề" />
        </Form.Item>
      </div>
      <Form.Item name="status" label="Trạng thái" rules={[{ required: true, message: 'Vui lòng chọn trạng thái' }]}>
        <Select placeholder="Chọn trạng thái" options={CommonStatusOptions} />
      </Form.Item>
      <Form.Item name="description" label="Mô tả">
        <Input.TextArea placeholder="Nhập mô tả chủ đề" rows={3} />
      </Form.Item>
    </>
  );

  return (
    <div className="p-6 bg-white rounded shadow">
      <h1 className="text-2xl font-bold mb-6">Quản lý chủ đề câu hỏi</h1>
      <BaseDataTable
        tableName="chủ đề"
        apiUrl={ENDPOINTS.API_ADMIN_TOPIC}
        columns={columns}
        filters={filters}
        formContent={formContent}
        formWidth={600}
        visibleCreate={true}
        visibleEdit={true}
        visibleDelete={true}
      />
    </div>
  );
};
