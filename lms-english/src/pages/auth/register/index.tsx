import { useEffect, useState } from 'react';
import { Button, Card, DatePicker, Form, Input, notification, Select, Typography } from 'antd';
import { Link, useNavigate } from 'react-router-dom';
import dayjs from 'dayjs';
import { authService, notificationService } from '@/api/service';
import { UserStatus } from '@/lib/enums';
import { GenderOptions } from '@/lib/constants';
import { AvatarUpload } from '@/components';
import { convertToFormData } from '@/lib/utils/common';

export const RegisterPage: React.FC = () => {
  const [form] = Form.useForm<any>();
  const navigate = useNavigate();
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [api, contextHolder] = notification.useNotification();

  // Initialize notification service
  useEffect(() => {
    notificationService.setNotificationApi(api);
  }, [api]);

  const handleSubmit = async (values: any) => {
    try {
      const formData = convertToFormData(values);
      formData.append('status', String(UserStatus.ACTIVE));
      if (avatarFile) formData.append('avatarFile', avatarFile);

      const response = await authService.register(formData);

      if (!response.data.isSuccess) {
        notificationService.error(response.data.message || 'Đăng ký thất bại');
        return;
      }

      notificationService.success(
        response.data.message || 'Đăng ký thành công, vui lòng đăng nhập'
      );
      navigate('/login', { replace: true });
    } catch (error: any) {
      notificationService.error(
        error?.response?.data?.message || error?.message || 'Đăng ký thất bại'
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-10">
      {contextHolder}
      <Card className="w-full max-w-xl shadow-sm border">
        <Typography.Title level={3} className="!mb-2 !text-center">
          Đăng ký tài khoản
        </Typography.Title>
        <Typography.Paragraph className="!text-center !text-gray-500 !mb-6">
          Tạo tài khoản để sử dụng hệ thống quản lý lớp học.
        </Typography.Paragraph>

        <Form form={form} layout="vertical" onFinish={handleSubmit} initialValues={{ gender: 0 }}>
          <div className="flex justify-center mb-6">
            <div className="w-36">
              <AvatarUpload variant="circle" onChange={setAvatarFile} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Form.Item
              name="firstName"
              label="Họ"
              rules={[{ required: true, message: 'Vui lòng nhập họ' }]}
            >
              <Input placeholder="Nguyễn" />
            </Form.Item>
            <Form.Item
              name="lastName"
              label="Tên"
              rules={[{ required: true, message: 'Vui lòng nhập tên' }]}
            >
              <Input placeholder="Văn A" />
            </Form.Item>
          </div>

          <Form.Item
            name="userName"
            label="Tên đăng nhập"
            rules={[{ required: true, message: 'Vui lòng nhập tên đăng nhập' }]}
          >
            <Input placeholder="username" autoComplete="username" />
          </Form.Item>

          <Form.Item
            name="email"
            label="Email"
            rules={[
              { required: true, message: 'Vui lòng nhập email' },
              { type: 'email', message: 'Email không hợp lệ' },
            ]}
          >
            <Input placeholder="example@email.com" autoComplete="email" />
          </Form.Item>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Form.Item
              name="phone"
              label="Số điện thoại"
              rules={[{ required: true, message: 'Vui lòng nhập số điện thoại' }]}
            >
              <Input placeholder="09xxxxxxxx" autoComplete="tel" />
            </Form.Item>

            <Form.Item
              name="gender"
              label="Giới tính"
              rules={[{ required: true, message: 'Vui lòng chọn giới tính' }]}
            >
              <Select placeholder="Chọn giới tính" options={GenderOptions} />
            </Form.Item>
          </div>

          <Form.Item name="address" label="Địa chỉ">
            <Input placeholder="Địa chỉ hiện tại" autoComplete="street-address" />
          </Form.Item>

          <Form.Item
            name="dateOfBirth"
            label="Ngày sinh"
            rules={[{ required: true, message: 'Vui lòng chọn ngày sinh' }]}
          >
            <DatePicker
              className="w-full"
              format="DD/MM/YYYY"
              disabledDate={(current) => current && current > dayjs().endOf('day')}
            />
          </Form.Item>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Form.Item
              name="password"
              label="Mật khẩu"
              rules={[
                { required: true, message: 'Vui lòng nhập mật khẩu' },
                { min: 6, message: 'Mật khẩu tối thiểu 6 ký tự' },
              ]}
            >
              <Input.Password placeholder="Nhập mật khẩu" autoComplete="new-password" />
            </Form.Item>

            <Form.Item
              name="confirmPassword"
              label="Xác nhận mật khẩu"
              dependencies={['password']}
              rules={[
                { required: true, message: 'Vui lòng xác nhận mật khẩu' },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!value || getFieldValue('password') === value) {
                      return Promise.resolve();
                    }
                    return Promise.reject(new Error('Mật khẩu xác nhận không khớp'));
                  },
                }),
              ]}
            >
              <Input.Password placeholder="Xác nhận mật khẩu" autoComplete="new-password" />
            </Form.Item>
          </div>

          <Button type="primary" htmlType="submit" block>
            Đăng ký
          </Button>

          <Typography.Paragraph className="!text-center !mt-4 !mb-0">
            Đã có tài khoản? <Link to="/login">Đăng nhập</Link>
          </Typography.Paragraph>
        </Form>
      </Card>
    </div>
  );
};

export default RegisterPage;
