import { Button, Form, Input } from 'antd';
import { LockOutlined } from '@ant-design/icons';
import { useState } from 'react';
import { authService } from '@/api/service/auth';
import { notificationService } from '@/api/service/notification';
import { useAuthStore } from '@/lib/store/auth';
import { ConfirmModal } from '@/components/confirm-modal';

export const ChangePasswordCard = () => {
  const [form] = Form.useForm();
  const { currentUser } = useAuthStore();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pendingValues, setPendingValues] = useState<{
    oldPassword: string;
    newPassword: string;
  } | null>(null);

  const handleFinish = (values: { oldPassword: string; newPassword: string }) => {
    setPendingValues(values);
    setConfirmOpen(true);
  };

  const handleConfirm = async () => {
    if (!pendingValues) return;
    setConfirmOpen(false);
    try {
      const response = await authService.changePassword({
        userId: currentUser?.id,
        oldPassword: pendingValues.oldPassword,
        newPassword: pendingValues.newPassword,
      });
      if ((response.data as any)?.isSuccess === false) {
        notificationService.error((response.data as any)?.message || 'Đổi mật khẩu thất bại');
        return;
      }
      notificationService.success('Đổi mật khẩu thành công');
      form.resetFields();
      setPendingValues(null);
    } catch (err: any) {
      notificationService.error('Có lỗi xảy ra', err?.message);
    }
  };

  const handleCancel = () => {
    setConfirmOpen(false);
    setPendingValues(null);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4">
      <ConfirmModal
        open={confirmOpen}
        onConfirm={handleConfirm}
        onCancel={handleCancel}
        title="Xác nhận đổi mật khẩu"
        content="Bạn có chắc chắn muốn đổi mật khẩu không?"
        okText="Đổi mật khẩu"
        type="warning"
      />
      <h2 className="text-base font-semibold text-gray-800 mb-4">Đổi mật khẩu</h2>
      <Form form={form} layout="vertical" onFinish={handleFinish}>
        <Form.Item
          label={<span className="text-gray-600 text-sm">Mật khẩu cũ</span>}
          name="oldPassword"
          rules={[{ required: true, message: 'Vui lòng nhập mật khẩu cũ' }]}
          className="mb-3"
        >
          <Input.Password
            prefix={<LockOutlined className="text-gray-400" />}
            placeholder="••••••••"
            size="large"
          />
        </Form.Item>

        <Form.Item
          label={<span className="text-gray-600 text-sm">Mật khẩu mới</span>}
          name="newPassword"
          rules={[{ required: true, message: 'Vui lòng nhập mật khẩu mới' }]}
          className="mb-3"
        >
          <Input.Password
            prefix={<LockOutlined className="text-gray-400" />}
            placeholder="••••••••"
            size="large"
          />
        </Form.Item>

        <Form.Item
          label={<span className="text-gray-600 text-sm">Xác nhận mật khẩu mới</span>}
          name="confirmPassword"
          dependencies={['newPassword']}
          rules={[
            { required: true, message: 'Vui lòng xác nhận mật khẩu mới' },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue('newPassword') === value) return Promise.resolve();
                return Promise.reject(new Error('Mật khẩu xác nhận không khớp'));
              },
            }),
          ]}
          className="mb-4"
        >
          <Input.Password
            prefix={<LockOutlined className="text-gray-400" />}
            placeholder="••••••••"
            size="large"
          />
        </Form.Item>

        <Button block htmlType="submit" className="border-gray-300 text-gray-700">
          Đổi mật khẩu
        </Button>
      </Form>
    </div>
  );
};
