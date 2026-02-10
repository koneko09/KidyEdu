import React from "react";
import { Card, Form, Input, Button, Switch, Space, message } from "antd";
import {
  SaveOutlined,
  ReloadOutlined,
  SettingOutlined,
  TeamOutlined,
  LockOutlined,
} from "@ant-design/icons";

export const AdminSettingsPage: React.FC = () => {
  const [form] = Form.useForm();

  const onFinish = (values: any) => {
    console.log("Saved settings", values);
    message.success("Cài đặt đã được lưu thành công!");
  };

  const onReset = () => {
    form.resetFields();
  };

  return (
    <div className="space-y-6 md:space-y-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-2xl md:text-4xl font-bold text-gray-900">
          Cài đặt hệ thống
        </h1>
        <p className="text-sm md:text-base text-gray-600">
          Quản lý cấu hình tổ chức, tính năng và bảo mật
        </p>
      </div>

      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        initialValues={{
          allowRegistrations: true,
          emailNotifications: true,
          maintenanceMode: false,
          twoFactorAuth: false,
        }}
      >
        {/* Organization Settings */}
        <Card className="border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-shadow mb-6 md:mb-8 rounded-xl">
          <div className="flex items-center gap-3 mb-6">
            <SettingOutlined className="text-xl md:text-2xl text-indigo-600" />
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-0">
              Cài đặt tổ chức
            </h2>
          </div>

          <div className="space-y-4">
            <Form.Item label="Tên tổ chức" name="orgName" required>
              <Input
                placeholder="Nhập tên tổ chức"
                size="large"
                className="rounded-lg"
              />
            </Form.Item>

            <Form.Item label="Mô tả" name="description">
              <Input.TextArea
                rows={4}
                placeholder="Mô tả chi tiết về tổ chức"
                className="rounded-lg"
              />
            </Form.Item>

            <Form.Item label="Email liên hệ" name="contactEmail" required>
              <Input
                type="email"
                placeholder="Nhập email liên hệ"
                size="large"
                className="rounded-lg"
              />
            </Form.Item>

            <Form.Item label="Số điện thoại" name="phone">
              <Input
                placeholder="Nhập số điện thoại"
                size="large"
                className="rounded-lg"
              />
            </Form.Item>
          </div>
        </Card>

        {/* Features Settings */}
        <Card className="border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-shadow mb-6 md:mb-8 rounded-xl">
          <div className="flex items-center gap-3 mb-6">
            <TeamOutlined className="text-xl md:text-2xl text-purple-600" />
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-0">
              Cài đặt tính năng
            </h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <div className="font-medium text-gray-900">
                  Cho phép đăng ký tài khoản mới
                </div>
                <div className="text-sm text-gray-600">
                  Cho phép người dùng mới tự đăng ký tài khoản
                </div>
              </div>
              <Form.Item
                name="allowRegistrations"
                valuePropName="checked"
                className="mb-0"
              >
                <Switch />
              </Form.Item>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <div className="font-medium text-gray-900">
                  Thông báo qua email
                </div>
                <div className="text-sm text-gray-600">
                  Gửi thông báo cho người dùng qua email
                </div>
              </div>
              <Form.Item
                name="emailNotifications"
                valuePropName="checked"
                className="mb-0"
              >
                <Switch />
              </Form.Item>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <div className="font-medium text-gray-900">Chế độ bảo trì</div>
                <div className="text-sm text-gray-600">
                  Tắt hệ thống cho người dùng thông thường
                </div>
              </div>
              <Form.Item
                name="maintenanceMode"
                valuePropName="checked"
                className="mb-0"
              >
                <Switch />
              </Form.Item>
            </div>
          </div>
        </Card>

        {/* Security Settings */}
        <Card className="border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-shadow mb-6 md:mb-8 rounded-xl">
          <div className="flex items-center gap-3 mb-6">
            <LockOutlined className="text-xl md:text-2xl text-pink-600" />
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-0">
              Cài đặt bảo mật
            </h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <div className="font-medium text-gray-900">
                  Xác thực hai yếu tố (2FA)
                </div>
                <div className="text-sm text-gray-600">
                  Yêu cầu xác thực bổ sung cho các tài khoản quản trị
                </div>
              </div>
              <Form.Item
                name="twoFactorAuth"
                valuePropName="checked"
                className="mb-0"
              >
                <Switch />
              </Form.Item>
            </div>

            <Form.Item
              label="Thời hạn phiên đăng nhập (phút)"
              name="sessionTimeout"
            >
              <Input
                type="number"
                placeholder="Nhập số phút"
                size="large"
                defaultValue={30}
                className="rounded-lg"
              />
            </Form.Item>

            <Form.Item
              label="Độ dài tối thiểu mật khẩu"
              name="passwordMinLength"
            >
              <Input
                type="number"
                placeholder="Nhập số ký tự tối thiểu"
                size="large"
                defaultValue={8}
                className="rounded-lg"
              />
            </Form.Item>
          </div>
        </Card>

        {/* Form Actions */}
        <Card className="border-0 bg-white/80 backdrop-blur-sm shadow-sm rounded-xl">
          <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
            <div className="text-xs md:text-sm text-gray-600">
              Lần cập nhật cuối:{" "}
              <span className="font-medium">27/01/2025 14:30</span>
            </div>
            <Space size="middle">
              <Button icon={<ReloadOutlined />} onClick={onReset} size="large">
                Đặt lại
              </Button>
              <Button
                type="primary"
                htmlType="submit"
                icon={<SaveOutlined />}
                size="large"
                className="min-w-[150px]"
              >
                Lưu thay đổi
              </Button>
            </Space>
          </div>
        </Card>
      </Form>
    </div>
  );
};
