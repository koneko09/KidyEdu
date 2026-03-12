import { useRef } from 'react';
import { Button, Tag } from 'antd';
import { CheckCircleOutlined, StopOutlined } from '@ant-design/icons';
import type { ColumnType } from 'antd/es/table';
import { BaseDataTable } from '@/components/base-data-table';
import { ENDPOINTS } from '@/api/endpoint';
import type { PaginationFilter } from '@/lib/types';
import { FilterType } from '@/lib/enums/filter';
import { ModuleStatus } from '@/lib/enums/status';
import { ModuleContextLabels } from '@/lib/enums/module-context';
import { notificationService } from '@/api/service';
import axiosClient from '@/api/api-client';
import dayjs from 'dayjs';

const ModuleStatusLabels: Record<number, string> = {
  [ModuleStatus.ENABLE]: 'Đang bật',
  [ModuleStatus.DISNABLE]: 'Đang tắt',
};

export const AdminModulesPage = () => {
  const refreshRef = useRef<(() => void) | null>(null);

  const columns: ColumnType<any>[] = [
    {
      title: 'Mã module',
      dataIndex: 'moduleCode',
      key: 'moduleCode',
      width: 160,
    },
    {
      title: 'Tên module',
      dataIndex: 'moduleName',
      key: 'moduleName',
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
      title: 'Ngữ cảnh',
      dataIndex: 'context',
      key: 'context',
      width: 120,
      render: (value: number) => ModuleContextLabels[value] ?? '-',
    },
    {
      title: 'Thứ tự',
      dataIndex: 'orderNumber',
      key: 'orderNumber',
      width: 100,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      width: 130,
      render: (value: number) => {
        const isEnabled = value === ModuleStatus.ENABLE;
        return <Tag color={isEnabled ? 'green' : 'red'}>{ModuleStatusLabels[value] ?? '-'}</Tag>;
      },
    },
    {
      title: 'Ngày tạo',
      dataIndex: 'createdDate',
      key: 'createdDate',
      width: 160,
      render: (date: string) => (date ? dayjs(date).format('DD/MM/YYYY HH:mm') : ''),
    },
  ];

  const handleToggle = async (id: string, action: 'enable' | 'disable') => {
    try {
      const response = await axiosClient.put(`${ENDPOINTS.API_MODULE}/${action}/${id}`);
      if (response.data?.isSuccess === false) {
        notificationService.error(response.data?.message || 'Thao tác thất bại');
        return;
      }
      notificationService.success(action === 'enable' ? 'Đã bật module' : 'Đã tắt module');
      refreshRef.current?.();
    } catch (error: any) {
      notificationService.error('Thao tác thất bại', error?.message);
    }
  };

  return (
    <div className="p-6 bg-white rounded shadow">
      <h1 className="text-2xl font-bold mb-6">Quản lý module</h1>
      <BaseDataTable
        tableName="module"
        apiUrl={ENDPOINTS.API_MODULE}
        columns={columns}
        filters={filters}
        visibleCreate={false}
        visibleEdit={false}
        visibleDelete={false}
        visibleView={false}
        onFetchDataReady={(fn) => {
          refreshRef.current = fn;
        }}
        extraAction={(record) => {
          const isEnabled = record.status === ModuleStatus.ENABLE;
          return isEnabled ? (
            <Button
              size="small"
              type="text"
              danger
              icon={<StopOutlined />}
              onClick={() => handleToggle(record.id, 'disable')}
            ></Button>
          ) : (
            <Button
              size="small"
              type="text"
              className="!border-none"
              icon={<CheckCircleOutlined />}
              onClick={() => handleToggle(record.id, 'enable')}
            ></Button>
          );
        }}
      />
    </div>
  );
};

const filters: PaginationFilter[] = [
  {
    filterFields: ['ModuleCode', 'ModuleName'],
    condition: '==',
    filterType: FilterType.INPUT,
    title: 'Tìm kiếm',
    placeholder: 'Tìm theo mã, tên module...',
    className: 'w-[300px]',
  },
];
