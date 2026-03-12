import { useRef } from 'react';
import { Button, Tag } from 'antd';
import { UnlockOutlined, LockOutlined } from '@ant-design/icons';
import type { ColumnType } from 'antd/es/table';
import { BaseDataTable } from '@/components/base-data-table';
import { ENDPOINTS } from '@/api/endpoint';
import type { PaginationFilter } from '@/lib/types';
import { FilterType } from '@/lib/enums/filter';
import { notificationService } from '@/api/service';
import axiosClient from '@/api/api-client';
import dayjs from 'dayjs';
import { ClassStatus } from '@/lib/enums';

// ClassEnum: Opened = 0, Closed = 1 (theo ClassDto.Status)
const ClassStatusLabels: Record<number, string> = {
  [ClassStatus.OPEN]: 'Đang mở',
  [ClassStatus.CLOSED]: 'Đã đóng',
};

export const AdminClassesPage = () => {
  const refreshRef = useRef<(() => void) | null>(null);

  const handleOpen = async (id: string) => {
    try {
      const response = await axiosClient.post(`${ENDPOINTS.API_ADMIN_CLASS}/${id}/open`);
      if (response.data?.isSuccess === false) {
        notificationService.error(response.data?.message || 'Mở lớp thất bại');
        return;
      }
      notificationService.success('Đã mở lớp học');
      refreshRef.current?.();
    } catch (error: any) {
      notificationService.error('Mở lớp thất bại', error?.message);
    }
  };

  const handleClose = async (id: string) => {
    try {
      const response = await axiosClient.post(`${ENDPOINTS.API_ADMIN_CLASS}/${id}/close`);
      if (response.data?.isSuccess === false) {
        notificationService.error(response.data?.message || 'Đóng lớp thất bại');
        return;
      }
      notificationService.success('Đã đóng lớp học');
      refreshRef.current?.();
    } catch (error: any) {
      notificationService.error('Đóng lớp thất bại', error?.message);
    }
  };

  const columns: ColumnType<any>[] = [
    {
      title: 'Tên lớp',
      dataIndex: 'className',
      key: 'className',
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
      title: 'Người sở hữu',
      dataIndex: 'ownerName',
      key: 'ownerName',
      width: 160,
    },

    {
      title: 'Mã tham gia',
      dataIndex: 'joinCode',
      key: 'joinCode',
      width: 130,
    },
    {
      title: 'Số thành viên',
      dataIndex: 'memberCount',
      key: 'memberCount',
      width: 120,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (value: number) => (
        <Tag color={value === ClassStatus.OPEN ? 'green' : 'red'}>
          {ClassStatusLabels[value] ?? '-'}
        </Tag>
      ),
    },
    {
      title: 'Ngày tạo',
      dataIndex: 'createdDate',
      key: 'createdDate',
      width: 160,
      render: (date: string) => (date ? dayjs(date).format('DD/MM/YYYY HH:mm') : ''),
    },
  ];

  return (
    <div className="p-6 bg-white rounded shadow">
      <h1 className="text-2xl font-bold mb-6">Quản lý lớp học</h1>
      <BaseDataTable
        tableName="lớp học"
        apiUrl={ENDPOINTS.API_ADMIN_CLASS}
        columns={columns}
        filters={filters}
        visibleCreate={false}
        visibleEdit={false}
        visibleDelete={true}
        visibleView={false}
        onFetchDataReady={(fn) => {
          refreshRef.current = fn;
        }}
        extraAction={(record) =>
          record.status === ClassStatus.OPEN ? (
            <Button
              type="text"
              danger
              icon={<LockOutlined />}
              onClick={() => handleClose(record.id)}
            ></Button>
          ) : (
            <Button
              size="small"
              type="text"
              icon={<UnlockOutlined />}
              onClick={() => handleOpen(record.id)}
            ></Button>
          )
        }
      />
    </div>
  );
};

const filters: PaginationFilter[] = [
  {
    filterFields: ['ClassName'],
    condition: '==',
    filterType: FilterType.INPUT,
    title: 'Tìm kiếm',
    placeholder: 'Tìm theo tên lớp...',
    className: 'w-[300px]',
  },
];
