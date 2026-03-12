import { Form, Input } from 'antd';
import type { ColumnType } from 'antd/es/table';
import { BaseDataTable } from '@/components/base-data-table';
import { ENDPOINTS } from '@/api/endpoint';
import type { PaginationFilter } from '@/lib/types';
import { FilterType } from '@/lib/enums/filter';
import dayjs from 'dayjs';

const FormContent = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    <Form.Item
      name="name"
      label="Tên huy hiệu"
      rules={[{ required: true, message: 'Vui lòng nhập tên huy hiệu' }]}
    >
      <Input placeholder="Nhập tên huy hiệu" />
    </Form.Item>

    <Form.Item name="icon" label="Icon (tên icon hoặc URL)">
      <Input placeholder="Ví dụ: trophy, star..." />
    </Form.Item>

    <div className="md:col-span-2">
      <Form.Item
        name="condition"
        label="Điều kiện đạt huy hiệu"
        rules={[{ required: true, message: 'Vui lòng nhập điều kiện' }]}
      >
        <Input.TextArea rows={3} placeholder="Mô tả điều kiện để học viên nhận huy hiệu này" />
      </Form.Item>
    </div>
  </div>
);

export const AdminBadgesPage = () => {
  return (
    <div className="p-6 bg-white rounded shadow">
      <h1 className="text-2xl font-bold mb-6">Quản lý huy hiệu</h1>
      <BaseDataTable
        tableName="huy hiệu"
        apiUrl={ENDPOINTS.API_BADGE}
        columns={columns}
        filters={filters}
        formContent={FormContent}
        formWidth={600}
        visibleCreate={true}
        visibleEdit={true}
        visibleDelete={true}
        visibleView={true}
      />
    </div>
  );
};

const columns: ColumnType<any>[] = [
  {
    title: 'Tên huy hiệu',
    dataIndex: 'name',
    key: 'name',
    width: 200,
  },
  {
    title: 'Icon',
    dataIndex: 'icon',
    key: 'icon',
    width: 150,
  },
  {
    title: 'Điều kiện',
    dataIndex: 'condition',
    key: 'condition',
    width: 300,
    ellipsis: true,
  },
  {
    title: 'Ngày tạo',
    dataIndex: 'createdDate',
    key: 'createdDate',
    width: 160,
    render: (date: string) => (date ? dayjs(date).format('DD/MM/YYYY HH:mm') : ''),
  },
];

const filters: PaginationFilter[] = [
  {
    filterFields: ['Name'],
    condition: '==',
    filterType: FilterType.INPUT,
    title: 'Tìm kiếm',
    placeholder: 'Tìm theo tên huy hiệu...',
    className: 'w-[300px]',
  },
];
