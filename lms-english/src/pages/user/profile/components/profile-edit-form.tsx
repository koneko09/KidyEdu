import { Button, Card, Form, Input, Select } from 'antd';
import {
  EnvironmentOutlined,
  MailOutlined,
  PhoneOutlined,
  SaveOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { COUNTRY_OPTIONS, PROFILE_INITIAL_VALUES } from '../constants';

export const ProfileEditForm = ({ form, onFinish, onCancel }: any) => (
  <Card className="shadow-lg rounded-lg">
    <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">Chỉnh sửa thông tin</h2>

    <Form form={form} layout="vertical" onFinish={onFinish} initialValues={PROFILE_INITIAL_VALUES}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <Form.Item label="Họ và tên đầy đủ" name="fullName" required>
          <Input size="large" className="rounded-lg" prefix={<UserOutlined />} />
        </Form.Item>
        <Form.Item label="Email" name="email" required>
          <Input type="email" size="large" className="rounded-lg" prefix={<MailOutlined />} />
        </Form.Item>
        <Form.Item label="Số điện thoại" name="phone">
          <Input size="large" className="rounded-lg" prefix={<PhoneOutlined />} />
        </Form.Item>
        <Form.Item label="Ngày sinh" name="dateOfBirth">
          <Input type="date" size="large" className="rounded-lg" />
        </Form.Item>
        <Form.Item label="Thành phố" name="address">
          <Input size="large" className="rounded-lg" prefix={<EnvironmentOutlined />} />
        </Form.Item>
        <Form.Item label="Quốc gia" name="country">
          <Select size="large" options={COUNTRY_OPTIONS} />
        </Form.Item>
        <Form.Item label="Giới thiệu bản thân" name="bio" className="md:col-span-2">
          <Input.TextArea
            rows={4}
            size="large"
            className="rounded-lg"
            placeholder="Viết vài dòng về bản thân..."
          />
        </Form.Item>
      </div>

      <div className="flex flex-col md:flex-row justify-end gap-4 pt-6 border-t">
        <Button size="large" onClick={onCancel}>
          Hủy
        </Button>
        <Button type="primary" size="large" htmlType="submit" icon={<SaveOutlined />}>
          Lưu thay đổi
        </Button>
      </div>
    </Form>
  </Card>
);
