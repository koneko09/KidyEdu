import { Form, Image, Input, Select, DatePicker, Tag, Upload } from 'antd';
import type { ColumnType } from 'antd/es/table';
import type { UploadFile, RcFile } from 'antd/es/upload';
import { PlusOutlined, UserOutlined } from '@ant-design/icons';
import { BaseDataTable } from '@/components/base-data-table';
import { ENDPOINTS } from '@/api/endpoint';
import { getMinioUrl } from '@/lib/utils/minio';
import type { PaginationFilter, PaginationRequest, SelectOption } from '@/lib/types';
import { FilterType } from '@/lib/enums/filter';
import { Gender, GenderLabels, UserStatus, UserStatusLabels } from '@/lib/enums/status';
import { GenderOptions, UserStatusOptions } from '@/lib/constants';
import dayjs from 'dayjs';
import { useEffect, useMemo, useState } from 'react';
import { commonService, notificationService, userService } from '@/api/service';

const getBase64 = (file: RcFile): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (err) => reject(err);
  });

export const AdminUsersPage = () => {
  return (
    <div className="p-6 bg-white rounded shadow ">
      <h1 className="text-2xl font-bold mb-6">Quản lý người dùng</h1>
      <BaseDataTable
        tableName="người dùng"
        apiUrl={ENDPOINTS.API_USER}
        service={userService}
        columns={columns}
        filters={filters}
        formContent={(record, mode) => <FormContent record={record} mode={mode} />}
        formWidth={700}
        visibleCreate={true}
        visibleEdit={true}
        visibleDelete={true}
        transformBeforeSubmit={(values) => {
          const fd = new FormData();
          for (const [key, val] of Object.entries(values)) {
            if (val == null) continue;
            if (val instanceof File) {
              fd.append(key, val);
            } else if (typeof (val as any)?.toISOString === 'function') {
              fd.append(key, (val as any).toISOString());
            } else {
              fd.append(key, String(val));
            }
          }
          return fd;
        }}
      />
    </div>
  );
};

// Columns definition
const columns: ColumnType<any>[] = [
  {
    title: 'Tên đăng nhập',
    dataIndex: 'userName',
    key: 'userName',
    width: 150,
  },
  {
    title: 'Họ',
    dataIndex: 'firstName',
    key: 'firstName',
    width: 120,
  },
  {
    title: 'Tên',
    dataIndex: 'lastName',
    key: 'lastName',
    width: 120,
  },
  {
    title: 'Email',
    dataIndex: 'email',
    key: 'email',
    width: 200,
  },
  {
    title: 'Số điện thoại',
    dataIndex: 'phone',
    key: 'phone',
    width: 130,
  },
  {
    title: 'Giới tính',
    dataIndex: 'gender',
    key: 'gender',
    width: 100,
    render: (gender: number) => GenderLabels[gender as Gender] || 'Không xác định',
  },
  {
    title: 'Trạng thái',
    dataIndex: 'status',
    key: 'status',
    width: 120,
    render: (status: number) => {
      const color = status === UserStatus.ACTIVE ? 'green' : 'red';
      return <Tag color={color}>{UserStatusLabels[status as UserStatus]}</Tag>;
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
    filterFields: ['UserName', 'FirstName', 'LastName', 'Email', 'Phone'],
    condition: '==',
    filterType: FilterType.INPUT,
    title: 'Tìm kiếm',
    placeholder: 'Tìm theo tên, email, SĐT...',
    className: 'w-[350px]',
  },
];

// Form content — must be a proper React component so hooks are scoped to it
const FormContent = ({ record, mode }: { record: any; mode: 'create' | 'edit' | 'view' }) => {
  const form = Form.useFormInstance();
  const [roles, setRoles] = useState<any>([]);
  const [avatarFileList, setAvatarFileList] = useState<UploadFile[]>(() => {
    const url = getMinioUrl(record?.avatar);
    return url ? [{ uid: '-1', name: 'avatar', status: 'done' as const, url }] : [];
  });
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState('');

  const roleSelectOptions: SelectOption[] = useMemo(() => {
    return roles.map((item: any) => {
      return { label: item.roleName, value: item.id };
    });
  }, [roles]);

  const handlePreview = async (file: UploadFile) => {
    if (!file.url && !file.preview) {
      file.preview = await getBase64(file.originFileObj as RcFile);
    }
    setPreviewImage(file.url ?? (file.preview as string));
    setPreviewOpen(true);
  };

  useEffect(() => {
    const fetchRoles = async () => {
      const request: PaginationRequest = {
        pageIndex: 1,
        pageSize: 999,
      };
      try {
        const response = await commonService.getList(ENDPOINTS.API_ROLE, request);
        if (response.data?.isSuccess === false) {
          notificationService.error(response.data?.message || 'Lấy danh sách vai trò thất bại');
          return;
        }
        const data = response.data?.data.list || [];
        setRoles(data);
      } catch (error: any) {
        notificationService.error('Không thể tải danh sách vai trò', error?.message);
      }
    };

    fetchRoles();
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Avatar — full width */}
      <div className="md:col-span-2 flex justify-center mb-2">
        {/* Đăng ký field avatarFile ẩn để form.validateFields() trả về giá trị */}
        <Form.Item name="avatarFile" style={{ display: 'none' }}>
          <input type="text" />
        </Form.Item>

        {mode === 'view' ? (
          getMinioUrl(record?.avatar) ? (
            <img
              src={getMinioUrl(record?.avatar)}
              alt="avatar"
              className="rounded-full object-cover"
              style={{ width: 80, height: 80 }}
            />
          ) : (
            <div
              className="rounded-full bg-gray-100 flex items-center justify-center text-gray-400"
              style={{ width: 80, height: 80, fontSize: 36 }}
            >
              <UserOutlined />
            </div>
          )
        ) : (
          <>
            <Upload
              listType="picture-circle"
              fileList={avatarFileList}
              maxCount={1}
              accept="image/*"
              onPreview={handlePreview}
              beforeUpload={(file) => {
                setAvatarFileList([
                  {
                    uid: file.uid,
                    name: file.name,
                    status: 'done',
                    originFileObj: file,
                  },
                ]);
                form.setFieldValue('avatarFile', file);
                return false;
              }}
              onRemove={() => {
                setAvatarFileList([]);
                form.setFieldValue('avatarFile', null);
              }}
            >
              {avatarFileList.length === 0 && (
                <button type="button" style={{ border: 0, background: 'none' }}>
                  <PlusOutlined />
                  <div style={{ marginTop: 8, fontSize: 12 }}>Ảnh</div>
                </button>
              )}
            </Upload>
            {previewImage && (
              <Image
                wrapperStyle={{ display: 'none' }}
                preview={{
                  visible: previewOpen,
                  onVisibleChange: (v) => setPreviewOpen(v),
                  afterOpenChange: (v) => !v && setPreviewImage(''),
                }}
                src={previewImage}
              />
            )}
          </>
        )}
      </div>

      <Form.Item
        name="userName"
        label="Tên đăng nhập"
        rules={[{ required: true, message: 'Vui lòng nhập tên đăng nhập' }]}
      >
        <Input placeholder="Nhập tên đăng nhập" disabled={mode === 'edit'} />
      </Form.Item>

      {mode === 'create' && (
        <Form.Item
          name="password"
          label="Mật khẩu"
          rules={[{ required: true, message: 'Vui lòng nhập mật khẩu' }]}
        >
          <Input.Password placeholder="Nhập mật khẩu" />
        </Form.Item>
      )}

      <Form.Item
        name="firstName"
        label="Họ"
        rules={[{ required: true, message: 'Vui lòng nhập họ' }]}
      >
        <Input placeholder="Nhập họ" />
      </Form.Item>

      <Form.Item
        name="lastName"
        label="Tên"
        rules={[{ required: true, message: 'Vui lòng nhập tên' }]}
      >
        <Input placeholder="Nhập tên" />
      </Form.Item>

      <Form.Item
        name="email"
        label="Email"
        rules={[
          { required: true, message: 'Vui lòng nhập email' },
          { type: 'email', message: 'Email không hợp lệ' },
        ]}
      >
        <Input placeholder="Nhập email" />
      </Form.Item>

      <Form.Item name="phone" label="Số điện thoại">
        <Input placeholder="Nhập số điện thoại" />
      </Form.Item>

      <Form.Item name="gender" label="Giới tính">
        <Select placeholder="Chọn giới tính" options={GenderOptions} />
      </Form.Item>

      <Form.Item name="dateOfBirth" label="Ngày sinh">
        <DatePicker format="DD/MM/YYYY" placeholder="Chọn ngày sinh" style={{ width: '100%' }} />
      </Form.Item>

      <Form.Item
        name="status"
        label="Trạng thái"
        rules={[{ required: true, message: 'Vui lòng chọn trạng thái' }]}
      >
        <Select placeholder="Chọn trạng thái" options={UserStatusOptions} />
      </Form.Item>
      <div className={mode === 'create' ? '' : 'md:col-span-2'}>
        <Form.Item
          name="roleId"
          label="Vai trò"
          rules={[{ required: true, message: 'Vui lòng chọn vai trò' }]}
        >
          <Select placeholder="Chọn vai trò" options={roleSelectOptions} />
        </Form.Item>
      </div>
      <div className="md:col-span-2">
        <Form.Item name="address" label="Địa chỉ">
          <Input.TextArea placeholder="Nhập địa chỉ" rows={2} />
        </Form.Item>
      </div>
    </div>
  );
};
