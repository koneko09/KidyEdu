import { useEffect } from 'react';
import { Button, DatePicker, Divider, Form, Input, Select } from 'antd';
import {
  CalendarOutlined,
  EnvironmentOutlined,
  MailOutlined,
  PhoneOutlined,
  SaveOutlined,
  UserOutlined,
} from '@ant-design/icons';
import dayjs from 'dayjs';
import { GenderOptions } from '@/lib/constants';
import { authService } from '@/api/service/auth';
import { notificationService } from '@/api/service/notification';
import { useAuthStore } from '@/lib/store/auth';
import { convertToFormData } from '@/lib/utils/common';

interface ProfileInfoFormProps {
  avatarFile?: File | null;
  avatarRemoved?: boolean;
}

export const ProfileInfoForm = ({ avatarFile, avatarRemoved }: ProfileInfoFormProps) => {
  const [form] = Form.useForm();
  const { getCurrentUser, refreshCurrentUser } = useAuthStore();

  useEffect(() => {
    const fetchCurrentUser = async () => {
      const currentUser = await getCurrentUser();
      if (!currentUser) return;
      console.log(currentUser);

      form.setFieldsValue({
        ...currentUser,
        dateOfBirth: currentUser.dateOfBirth ? dayjs(currentUser.dateOfBirth) : undefined,
      });
    };
    fetchCurrentUser();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const handleFinish = async (values: any) => {
    try {
      const formData = convertToFormData(values);
      if (avatarFile) {
        formData.append('avatarFile', avatarFile);
      } else if (avatarRemoved) {
        formData.append('removeAvatarFile', 'true');
      }

      const response = await authService.changeProfile(formData);
      if (response.data?.isSuccess === false) {
        notificationService.error(response.data?.message || 'Cập nhật thất bại');
        return;
      }
      notificationService.success('Hồ sơ đã được cập nhật thành công');
      await refreshCurrentUser();
    } catch (err: any) {
      notificationService.error('Có lỗi xảy ra', err?.message);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
      <Form form={form} layout="vertical" onFinish={handleFinish}>
        <h2 className="text-base font-semibold text-gray-800 mb-4">Thông tin hồ sơ</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-0">
          <Form.Item
            className="md:col-span-2"
            label={<span className="text-gray-600 text-sm">Tên đăng nhập</span>}
            name="userName"
          >
            <Input disabled size="large" prefix={<UserOutlined className="text-gray-400" />} />
          </Form.Item>

          <Form.Item
            label={<span className="text-gray-600 text-sm">Họ</span>}
            name="firstName"
            rules={[{ required: true, message: 'Vui lòng nhập họ' }]}
          >
            <Input
              placeholder="Nhập họ"
              size="large"
              prefix={<UserOutlined className="text-gray-400" />}
            />
          </Form.Item>

          <Form.Item
            label={<span className="text-gray-600 text-sm">Tên</span>}
            name="lastName"
            rules={[{ required: true, message: 'Vui lòng nhập tên' }]}
          >
            <Input
              placeholder="Nhập tên"
              size="large"
              prefix={<UserOutlined className="text-gray-400" />}
            />
          </Form.Item>

          <Form.Item
            label={<span className="text-gray-600 text-sm">Giới tính</span>}
            name="gender"
            rules={[{ required: true, message: 'Vui lòng chọn giới tính' }]}
          >
            <Select options={GenderOptions} placeholder="Chọn giới tính" size="large" />
          </Form.Item>

          <Form.Item
            label={<span className="text-gray-600 text-sm">Ngày sinh</span>}
            name="dateOfBirth"
            rules={[{ required: true, message: 'Vui lòng chọn ngày sinh' }]}
          >
            <DatePicker
              format="DD/MM/YYYY"
              placeholder="Chọn ngày sinh"
              size="large"
              className="w-full"
              suffixIcon={<CalendarOutlined className="text-gray-400" />}
            />
          </Form.Item>
        </div>

        <Divider className="my-4" />

        <h2 className="text-base font-semibold text-gray-800 mb-4">Thông tin liên hệ</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-0">
          <Form.Item
            label={<span className="text-gray-600 text-sm">Email</span>}
            name="email"
            rules={[
              { required: true, message: 'Vui lòng nhập email' },
              { type: 'email', message: 'Email không hợp lệ' },
            ]}
          >
            <Input
              placeholder="email@example.com"
              size="large"
              prefix={<MailOutlined className="text-gray-400" />}
            />
          </Form.Item>

          <Form.Item
            label={<span className="text-gray-600 text-sm">Số điện thoại</span>}
            name="phone"
            rules={[{ required: true, message: 'Vui lòng nhập số điện thoại' }]}
          >
            <Input
              placeholder="+84 xxx xxx xxx"
              size="large"
              prefix={<PhoneOutlined className="text-gray-400" />}
            />
          </Form.Item>

          <Form.Item
            label={<span className="text-gray-600 text-sm">Địa chỉ</span>}
            name="address"
            className="md:col-span-2"
          >
            <Input
              placeholder="Nhập địa chỉ"
              size="large"
              prefix={<EnvironmentOutlined className="text-gray-400" />}
            />
          </Form.Item>
        </div>

        <div className="flex justify-end pt-2 border-t border-gray-100">
          <Button
            type="primary"
            htmlType="submit"
            size="large"
            icon={<SaveOutlined />}
            className="px-8"
          >
            Lưu thay đổi
          </Button>
        </div>
      </Form>
    </div>
  );
};
