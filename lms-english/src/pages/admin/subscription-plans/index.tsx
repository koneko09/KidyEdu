import { Form, Input, InputNumber } from 'antd';
import type { ColumnType } from 'antd/es/table';
import { BaseDataTable } from '@/components/base-data-table';
import { ENDPOINTS } from '@/api/endpoint';
import type { PaginationFilter } from '@/lib/types';
import { FilterType } from '@/lib/enums/filter';
import dayjs from 'dayjs';

export const AdminSubscriptionPlansPage = () => {
  return (
    <div className="p-6 bg-white rounded shadow ">
      <h1 className="text-2xl font-bold mb-6">Quản lý gói dịch vụ</h1>
      <BaseDataTable
        tableName="gói dịch vụ"
        apiUrl={ENDPOINTS.API_SUBSCRIPTION_PLAN}
        columns={columns}
        filters={filters}
        formContent={formContent}
        formWidth={700}
        visibleCreate={true}
        visibleEdit={true}
        visibleDelete={true}
      />
    </div>
  );
};

// Columns definition
const columns: ColumnType<any>[] = [
  {
    title: 'Tên gói',
    dataIndex: 'name',
    key: 'name',
    width: 200,
  },
  {
    title: 'Mô tả',
    dataIndex: 'description',
    key: 'description',
    width: 250,
    ellipsis: true,
  },
  {
    title: 'Giá (VNĐ)',
    dataIndex: 'price',
    key: 'price',
    width: 150,
    render: (price?: number) => (price ? price.toLocaleString('vi-VN') : '0'),
  },
  {
    title: 'Thời hạn (ngày)',
    dataIndex: 'duration',
    key: 'duration',
    width: 130,
    render: (duration?: number) => duration || 0,
  },
  {
    title: 'Số lớp tối đa',
    dataIndex: 'maxClasses',
    key: 'maxClasses',
    width: 130,
    render: (max?: number) => max || 'Không giới hạn',
  },
  {
    title: 'Học viên/Lớp',
    dataIndex: 'maxStudentsPerClass',
    key: 'maxStudentsPerClass',
    width: 130,
    render: (max?: number) => max || 'Không giới hạn',
  },
  {
    title: 'Tổng học viên',
    dataIndex: 'maxTotalStudents',
    key: 'maxTotalStudents',
    width: 130,
    render: (max?: number) => max || 'Không giới hạn',
  },
  {
    title: 'Ngày tạo',
    dataIndex: 'createdDate',
    key: 'createdDate',
    width: 150,
    render: (date: string) => (date ? dayjs(date).format('DD/MM/YYYY HH:mm') : ''),
  },
];

// Filter configuration
const filters: PaginationFilter[] = [
  {
    filterFields: ['Name', 'Description'],
    condition: '==',
    filterType: FilterType.INPUT,
    title: 'Tìm kiếm',
    placeholder: 'Tìm theo tên gói, mô tả...',
    className: 'w-[350px]',
  },
];

// Form content
const formContent = (_record: any, _mode: 'create' | 'edit' | 'view') => (
  <>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Form.Item
        name="name"
        label="Tên gói dịch vụ"
        rules={[{ required: true, message: 'Vui lòng nhập tên gói' }]}
      >
        <Input placeholder="Nhập tên gói dịch vụ" />
      </Form.Item>

      <Form.Item name="description" label="Mô tả">
        <Input.TextArea placeholder="Nhập mô tả gói dịch vụ" rows={3} />
      </Form.Item>

      <Form.Item
        name="price"
        label="Giá (VNĐ)"
        rules={[{ required: true, message: 'Vui lòng nhập giá' }]}
      >
        <InputNumber
          placeholder="Nhập giá"
          min={0}
          style={{ width: '100%' }}
          formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
        />
      </Form.Item>

      <Form.Item
        name="duration"
        label="Thời hạn (ngày)"
        rules={[{ required: true, message: 'Vui lòng nhập thời hạn' }]}
      >
        <InputNumber placeholder="Nhập số ngày" min={1} style={{ width: '100%' }} />
      </Form.Item>

      <Form.Item
        name="maxClasses"
        label="Số lớp học tối đa"
        tooltip="Để trống hoặc 0 nếu không giới hạn"
      >
        <InputNumber placeholder="Nhập số lớp tối đa" min={0} style={{ width: '100%' }} />
      </Form.Item>

      <Form.Item
        name="maxStudentsPerClass"
        label="Số học viên tối đa/lớp"
        tooltip="Để trống hoặc 0 nếu không giới hạn"
      >
        <InputNumber
          placeholder="Nhập số học viên tối đa mỗi lớp"
          min={0}
          style={{ width: '100%' }}
        />
      </Form.Item>

      <Form.Item
        name="maxTotalStudents"
        label="Tổng số học viên tối đa"
        tooltip="Để trống hoặc 0 nếu không giới hạn"
      >
        <InputNumber placeholder="Nhập tổng số học viên tối đa" min={0} style={{ width: '100%' }} />
      </Form.Item>
      <div className="md:col-span-2">
        <Form.Item name="description" label="Mô tả">
          <Input.TextArea placeholder="Nhập mô tả" rows={2} />
        </Form.Item>
      </div>
    </div>
  </>
);
