import { Button, Form, Input, Select, Switch, Tag } from 'antd';
import { SafetyOutlined } from '@ant-design/icons';
import type { ColumnType } from 'antd/es/table';
import { BaseDataTable } from '@/components/base-data-table';
import { PermissionModal } from '@/components';
import { ENDPOINTS } from '@/api/endpoint';
import { notificationService, permissionService } from '@/api/service';
import type { PaginationFilter } from '@/lib/types';
import { FilterType } from '@/lib/enums/filter';
import { CommonStatus, CommonStatusLabels } from '@/lib/enums/status';
import { CommonStatusOptions } from '@/lib/constants';
import { useState } from 'react';
import dayjs from 'dayjs';

export const AdminRolesPage = () => {
  const [permissionModalOpen, setPermissionModalOpen] = useState(false);
  const [selectedRoleId, setSelectedRoleId] = useState<string | null>(null);
  const [selectedPermissionIds, setSelectedPermissionIds] = useState<string[]>([]);

  const handleOpenPermission = async (record: any) => {
    if (!record?.id) {
      notificationService.warning('Không tìm thấy vai trò để phân quyền');
      return;
    }

    try {
      const response = await permissionService.getRolePermission(record.id);
      const data = response.data?.data || response.data || [];
      const ids = (data as any[]).map((item: any) => item.id).filter(Boolean);

      setSelectedRoleId(record.id);
      setSelectedPermissionIds(ids);
      setPermissionModalOpen(true);
    } catch (error: any) {
      notificationService.error('Không thể tải quyền của vai trò', error?.message);
    }
  };

  const handleRolePermissionSelected = async (items: any[]) => {
    if (!selectedRoleId) {
      notificationService.warning('Không tìm thấy vai trò để lưu quyền');
      return;
    }

    const ids = (items || []).map((item: any) => item?.id).filter(Boolean);
    setSelectedPermissionIds(ids);

    try {
      const response = await permissionService.setRolePermission(selectedRoleId, ids);
      if (response.data?.isSuccess === false) {
        notificationService.error(response.data?.message || 'Lưu phân quyền thất bại');
        return;
      }
      notificationService.success('Lưu phân quyền thành công');
      setPermissionModalOpen(false);
    } catch (error: any) {
      notificationService.error('Lưu phân quyền thất bại', error?.message);
    }
  };

  // Columns definition
  const columns: ColumnType<any>[] = [
    {
      title: 'Mã vai trò',
      dataIndex: 'roleCode',
      key: 'roleCode',
      width: 150,
    },
    {
      title: 'Tên vai trò',
      dataIndex: 'roleName',
      key: 'roleName',
      width: 200,
    },

    {
      title: 'Quản trị viên',
      dataIndex: 'isAdministrator',
      key: 'isAdministrator',
      width: 150,
      render: (isAdmin: boolean) => (
        <Tag color={isAdmin ? 'red' : 'blue'}>{isAdmin ? 'Quản trị viên' : 'Người dùng'}</Tag>
      ),
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (status?: number) => {
        const color = status === CommonStatus.ACTIVE ? 'green' : 'red';
        return <Tag color={color}>{CommonStatusLabels[status as CommonStatus]}</Tag>;
      },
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
      filterFields: ['RoleName', 'RoleCode'],
      condition: '==',
      filterType: FilterType.INPUT,
      title: 'Tìm kiếm',
      placeholder: 'Tìm theo tên vai trò, mã...',
      className: 'w-[350px]',
    },
  ];

  // Form content
  const formContent = (_record: any, mode: 'create' | 'edit' | 'view') => (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Form.Item
          name="roleCode"
          label="Mã vai trò"
          rules={[{ required: true, message: 'Vui lòng nhập mã vai trò' }]}
        >
          <Input placeholder="Nhập mã vai trò" disabled={mode === 'edit'} />
        </Form.Item>
        <Form.Item
          name="roleName"
          label="Tên vai trò"
          rules={[{ required: true, message: 'Vui lòng nhập tên vai trò' }]}
        >
          <Input placeholder="Nhập tên vai trò" />
        </Form.Item>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Form.Item
          name="status"
          label="Trạng thái"
          rules={[{ required: true, message: 'Vui lòng chọn trạng thái' }]}
        >
          <Select placeholder="Chọn trạng thái" options={CommonStatusOptions} />
        </Form.Item>

        <Form.Item name="isAdministrator" label="Vai trò quản trị viên" valuePropName="checked">
          <Switch checkedChildren="Có" unCheckedChildren="Không" />
        </Form.Item>
        <div className="md:col-span-2">
          <Form.Item name="description" label="Mô tả">
            <Input.TextArea placeholder="Nhập mô tả" rows={2} />
          </Form.Item>
        </div>
      </div>
    </>
  );

  return (
    <div className="p-6 bg-white rounded shadow ">
      <h1 className="text-2xl font-bold mb-6">Quản lý vai trò</h1>
      <BaseDataTable
        tableName="vai trò"
        apiUrl={ENDPOINTS.API_ROLE}
        columns={columns}
        filters={filters}
        formContent={formContent}
        formWidth={600}
        visibleCreate={true}
        visibleEdit={true}
        visibleDelete={true}
        extraAction={(record) => (
          <Button
            title="Phân quyền"
            type="text"
            icon={<SafetyOutlined />}
            onClick={() => handleOpenPermission(record)}
          />
        )}
      />

      <PermissionModal
        open={permissionModalOpen}
        onCancel={() => setPermissionModalOpen(false)}
        selectedPermissionIds={selectedPermissionIds}
        onChangeSelected={handleRolePermissionSelected}
        width={1000}
      />
    </div>
  );
};
