import type { FC } from 'react';
import { Avatar, Form, Input, Modal } from 'antd';
import { UserOutlined } from '@ant-design/icons';

interface JoinClassModalProps {
  open: boolean;
  onClose: () => void;
  onJoined: (code: string) => void;
  currentUser: any;
}

export const JoinClassModal: FC<JoinClassModalProps> = ({
  open,
  onClose,
  onJoined,
  currentUser,
}) => {
  const [form] = Form.useForm();

  const handleOk = async () => {
    const values = await form.validateFields();
    const code: string = (values.code as string).trim();
    onJoined(code);
    form.resetFields();
    onClose();
  };

  return (
    <Modal
      title="Tham gia lớp học"
      open={open}
      onOk={handleOk}
      onCancel={() => {
        form.resetFields();
        onClose();
      }}
      okText="Tham gia"
      cancelText="Huỷ"
      width={560}
    >
      <div className="space-y-4">
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
          <p className="text-sm text-gray-700 mb-3">Bạn đang đăng nhập bằng tài khoản</p>
          <div className="flex items-center gap-3">
            <Avatar size={42} icon={<UserOutlined />} className="!bg-indigo-500" />
            <div>
              <p className="text-base font-semibold text-gray-900">
                {[currentUser?.firstName, currentUser?.lastName].filter(Boolean).join(' ') ||
                  'Người dùng'}
              </p>
              <p className="text-sm text-gray-600">{currentUser?.email || 'Không có email'}</p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
          <p className="text-base font-semibold text-gray-900">Mã lớp</p>
          <p className="text-sm text-gray-600 mb-3">
            Đề nghị giáo viên của bạn cung cấp mã lớp rồi nhập mã đó vào đây.
          </p>
          <Form form={form} layout="vertical">
            <Form.Item
              name="code"
              label={null}
              rules={[
                { required: true, message: 'Vui lòng nhập mã lớp học' },
                { len: 8, message: 'Mã lớp học phải đúng 8 ký tự' },
              ]}
            >
              <Input placeholder="Nhập mã lớp" />
            </Form.Item>
          </Form>
        </div>

        <div>
          <p className="font-semibold text-gray-900">Cách đăng nhập bằng mã lớp học</p>
          <ul className="list-disc pl-5 text-gray-700 text-sm space-y-1 mt-2">
            <li>Sử dụng tài khoản được cấp phép.</li>
            <li>Sử dụng mã lớp 8 ký tự, không có dấu cách, ký hiệu hay các dấu chữ.</li>
          </ul>
        </div>
      </div>
    </Modal>
  );
};
