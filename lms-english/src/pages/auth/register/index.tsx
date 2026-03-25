import { useEffect, useState } from 'react';
import {
  Button,
  Card,
  DatePicker,
  Form,
  Input,
  notification,
  Select,
  Tooltip,
  Typography,
} from 'antd';
import { Link, useNavigate } from 'react-router-dom';
import dayjs from 'dayjs';
import { authService, notificationService } from '@/api/service';
import { UserStatus } from '@/lib/enums';
import { GenderOptions } from '@/lib/constants';
import { AvatarUpload } from '@/components';
import { convertToFormData } from '@/lib/utils/common';
import { parseScimErrorToVietnamese } from '@/lib/utils/scim-error';

/** Chữ cái (gồm Unicode / tiếng Việt), khoảng trắng, dấu . ' - */
const namePattern = /^[\p{L}\s'.-]{1,50}$/u;

/** Tên đăng nhập: chữ, số, dấu gạch dưới/chấm/gạch ngang, 3–32 ký tự */
const userNamePattern = /^[a-zA-Z0-9._-]{3,32}$/;

/** Số điện thoại VN: 10 số, bắt đầu 03/05/07/08/09 */
const vnPhonePattern = /^0(3|5|7|8|9)\d{8}$/;

/** Quy tắc mật khẩu thường gặp của WSO2 Identity Server (SCIM). */
const passwordRules = [
  { required: true, message: 'Vui lòng nhập mật khẩu' },
  { min: 8, message: 'Mật khẩu tối thiểu 8 ký tự' },
  {
    pattern: /[A-Z]/,
    message: 'Mật khẩu phải có ít nhất 1 chữ in hoa (A–Z)',
  },
  {
    pattern: /[a-z]/,
    message: 'Mật khẩu phải có ít nhất 1 chữ thường (a–z)',
  },
  {
    pattern: /\d/,
    message: 'Mật khẩu phải có ít nhất 1 chữ số (0–9)',
  },
];

const nameFieldRules = [
  { required: true, message: 'Trường này là bắt buộc' },
  { whitespace: true, message: 'Không được chỉ nhập khoảng trắng' },
  { max: 50, message: 'Tối đa 50 ký tự' },
  {
    pattern: namePattern,
    message: 'Chỉ dùng chữ cái (có dấu), khoảng trắng và các ký tự . \' -',
  },
];

const dateOfBirthRules = [
  { required: true, message: 'Vui lòng chọn ngày sinh' },
  () => ({
    validator(_: unknown, value: dayjs.Dayjs | null | undefined) {
      if (!value || !dayjs.isDayjs(value)) return Promise.resolve();
      if (value.isAfter(dayjs(), 'day')) {
        return Promise.reject(new Error('Ngày sinh không được sau hôm nay'));
      }
      if (value.isBefore(dayjs('1900-01-01'), 'day')) {
        return Promise.reject(new Error('Ngày sinh không hợp lệ'));
      }
      return Promise.resolve();
    },
  }),
];

export const RegisterPage: React.FC = () => {
  const [form] = Form.useForm<any>();
  const navigate = useNavigate();
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [api, contextHolder] = notification.useNotification();
  const [submittable, setSubmittable] = useState(false);

  /** Theo dõi toàn bộ field để chỉ bật nút khi validate pass */
  const allValues = Form.useWatch([], form);

  // Initialize notification service
  useEffect(() => {
    notificationService.setNotificationApi(api);
  }, [api]);

  useEffect(() => {
    let cancelled = false;
    form
      .validateFields({ validateOnly: true })
      .then(() => {
        if (!cancelled) setSubmittable(true);
      })
      .catch(() => {
        if (!cancelled) setSubmittable(false);
      });
    return () => {
      cancelled = true;
    };
  }, [form, allValues]);

  const handleSubmit = async (values: any) => {
    try {
      const formData = convertToFormData(values);
      formData.append('status', String(UserStatus.ACTIVE));
      if (avatarFile) formData.append('avatarFile', avatarFile);

      const response = await authService.register(formData);

      if (!response.data.isSuccess) {
        notificationService.error(
          parseScimErrorToVietnamese(response.data.message) || 'Đăng ký thất bại'
        );
        return;
      }

      notificationService.success(
        response.data.message || 'Đăng ký thành công, vui lòng đăng nhập'
      );
      navigate('/login', { replace: true });
    } catch (error: any) {
      const raw =
        error?.response?.data?.message || error?.message || 'Đăng ký thất bại';
      notificationService.error(parseScimErrorToVietnamese(raw));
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

        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          initialValues={{ gender: 0 }}
          validateTrigger={['onChange', 'onBlur']}
        >
          <div className="flex justify-center mb-6">
            <div className="w-36">
              <AvatarUpload variant="circle" onChange={setAvatarFile} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Form.Item name="firstName" label="Họ" rules={nameFieldRules} hasFeedback>
              <Input placeholder="Ví dụ: Nguyễn" allowClear />
            </Form.Item>
            <Form.Item name="lastName" label="Tên" rules={nameFieldRules} hasFeedback>
              <Input placeholder="Ví dụ: Văn A" allowClear />
            </Form.Item>
          </div>

          <Form.Item
            name="userName"
            label="Tên đăng nhập"
            hasFeedback
            rules={[
              { required: true, message: 'Vui lòng nhập tên đăng nhập' },
              { whitespace: true, message: 'Không được chỉ nhập khoảng trắng' },
              {
                pattern: userNamePattern,
                message: '3–32 ký tự: chữ, số, dấu chấm (.), gạch dưới (_) hoặc gạch ngang (-)',
              },
            ]}
          >
            <Input placeholder="hoc_sinh01" autoComplete="username" allowClear />
          </Form.Item>

          <Form.Item
            name="email"
            label="Email"
            hasFeedback
            normalize={(v) => (typeof v === 'string' ? v.trim() : v)}
            rules={[
              { required: true, message: 'Vui lòng nhập email' },
              { type: 'email', message: 'Nhập đúng định dạng email (vd: email@example.com)' },
              { max: 254, message: 'Email quá dài' },
            ]}
          >
            <Input placeholder="email@example.com" autoComplete="email" allowClear />
          </Form.Item>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Form.Item
              name="phone"
              label="Số điện thoại"
              hasFeedback
              rules={[
                { required: true, message: 'Vui lòng nhập số điện thoại' },
                { whitespace: true, message: 'Không được chỉ nhập khoảng trắng' },
                {
                  pattern: vnPhonePattern,
                  message: 'Nhập 10 số, bắt đầu bằng 03 / 05 / 07 / 08 / 09 (vd: 0912345678)',
                },
              ]}
            >
              <Input placeholder="0912345678" maxLength={10} autoComplete="tel" allowClear />
            </Form.Item>

            <Form.Item
              name="gender"
              label="Giới tính"
              rules={[{ required: true, message: 'Vui lòng chọn giới tính' }]}
            >
              <Select placeholder="Chọn giới tính" options={GenderOptions} />
            </Form.Item>
          </div>

          <Form.Item
            name="address"
            label="Địa chỉ"
            rules={[{ max: 200, message: 'Địa chỉ tối đa 200 ký tự' }]}
          >
            <Input
              placeholder="Không bắt buộc — số nhà, đường, phường/xã…"
              autoComplete="street-address"
              allowClear
              showCount
              maxLength={200}
            />
          </Form.Item>

          <Form.Item name="dateOfBirth" label="Ngày sinh" rules={dateOfBirthRules} hasFeedback>
            <DatePicker
              className="w-full"
              format="DD/MM/YYYY"
              placeholder="Chọn ngày sinh"
              disabledDate={(current) => current && current > dayjs().endOf('day')}
            />
          </Form.Item>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Form.Item name="password" label="Mật khẩu" rules={passwordRules} hasFeedback>
              <Input.Password placeholder="Tối thiểu 8 ký tự, có hoa, thường, số" autoComplete="new-password" />
            </Form.Item>

            <Form.Item
              name="confirmPassword"
              label="Xác nhận mật khẩu"
              dependencies={['password']}
              hasFeedback
              rules={[
                { required: true, message: 'Vui lòng xác nhận mật khẩu' },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!value || getFieldValue('password') === value) {
                      return Promise.resolve();
                    }
                    return Promise.reject(new Error('Mật khẩu xác nhận phải trùng với mật khẩu'));
                  },
                }),
              ]}
            >
              <Input.Password placeholder="Nhập lại mật khẩu" autoComplete="new-password" />
            </Form.Item>
          </div>

          <Tooltip
            title={
              submittable
                ? undefined
                : 'Điền đủ các ô có dấu * và đúng định dạng để kích hoạt nút Đăng ký'
            }
          >
            <span className="block w-full">
              <Button
                type="primary"
                htmlType="submit"
                block
                disabled={!submittable}
                className={
                  submittable
                    ? '!shadow-md'
                    : '!opacity-55 !cursor-not-allowed !shadow-none'
                }
              >
                Đăng ký
              </Button>
            </span>
          </Tooltip>

          <Typography.Paragraph className="!text-center !mt-4 !mb-0">
            Đã có tài khoản? <Link to="/login">Đăng nhập</Link>
          </Typography.Paragraph>
        </Form>
      </Card>
    </div>
  );
};

export default RegisterPage;
