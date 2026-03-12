import { Form, Input, InputNumber, DatePicker, Tag } from 'antd';
import type { ColumnType } from 'antd/es/table';
import { BaseDataTable } from '@/components/base-data-table';
import { ENDPOINTS } from '@/api/endpoint';
import type { PaginationFilter } from '@/lib/types';
import { FilterType } from '@/lib/enums/filter';
import dayjs from 'dayjs';

const PAYMENT_METHOD_OPTIONS = [
  { value: 'CASH', label: 'Tiền mặt' },
  { value: 'BANK_TRANSFER', label: 'Chuyển khoản' },
  { value: 'MOMO', label: 'MoMo' },
  { value: 'VNPAY', label: 'VNPay' },
  { value: 'ZALOPAY', label: 'ZaloPay' },
];

const FormContent = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    <Form.Item
      name="userId"
      label="ID người dùng"
      rules={[{ required: true, message: 'Vui lòng nhập ID người dùng' }]}
    >
      <Input placeholder="UUID của người dùng" />
    </Form.Item>

    <Form.Item
      name="amount"
      label="Số tiền (VNĐ)"
      rules={[{ required: true, message: 'Vui lòng nhập số tiền' }]}
    >
      <InputNumber
        min={0}
        style={{ width: '100%' }}
        formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
        placeholder="Nhập số tiền"
      />
    </Form.Item>

    <Form.Item
      name="method"
      label="Phương thức thanh toán"
      rules={[{ required: true, message: 'Vui lòng chọn phương thức' }]}
    >
      <Input placeholder="CASH, BANK_TRANSFER, MOMO..." />
    </Form.Item>

    <Form.Item name="paidAt" label="Thời gian thanh toán">
      <DatePicker
        showTime
        format="DD/MM/YYYY HH:mm"
        style={{ width: '100%' }}
        placeholder="Chọn thời gian"
      />
    </Form.Item>
  </div>
);

export const AdminPaymentsPage = () => {
  return (
    <div className="p-6 bg-white rounded shadow">
      <h1 className="text-2xl font-bold mb-6">Quản lý thanh toán</h1>
      <BaseDataTable
        tableName="thanh toán"
        apiUrl={ENDPOINTS.API_PAYMENT}
        columns={columns}
        filters={filters}
        formContent={FormContent}
        formWidth={660}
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
    title: 'ID người dùng',
    dataIndex: 'userId',
    key: 'userId',
    width: 220,
    ellipsis: true,
  },
  {
    title: 'Số tiền (VNĐ)',
    dataIndex: 'amount',
    key: 'amount',
    width: 150,
    render: (value?: number) => (value != null ? value.toLocaleString('vi-VN') : '0'),
  },
  {
    title: 'Phương thức',
    dataIndex: 'method',
    key: 'method',
    width: 150,
    render: (value: string) => {
      const found = PAYMENT_METHOD_OPTIONS.find((o) => o.value === value);
      return <Tag>{found?.label ?? value ?? '-'}</Tag>;
    },
  },
  {
    title: 'Thời gian thanh toán',
    dataIndex: 'paidAt',
    key: 'paidAt',
    width: 180,
    render: (date: string) => (date ? dayjs(date).format('DD/MM/YYYY HH:mm') : '-'),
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
    filterFields: ['Method'],
    condition: '==',
    filterType: FilterType.INPUT,
    title: 'Phương thức',
    placeholder: 'Tìm theo phương thức...',
    className: 'w-[260px]',
  },
];
