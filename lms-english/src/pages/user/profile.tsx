import {
  Card,
  Form,
  Input,
  Button,
  Avatar,
  Statistic,
  Tag,
  Select,
  message,
} from "antd";
import {
  UserOutlined,
  MailOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
  SaveOutlined,
  EditOutlined,
  CameraOutlined,
  BookOutlined,
  TrophyOutlined,
} from "@ant-design/icons";
import type { FC } from "react";
import { useState } from "react";

export const UserProfilePage: FC = () => {
  const [form] = Form.useForm();
  const [isEditing, setIsEditing] = useState(false);

  const onFinish = (values: Record<string, unknown>) => {
    console.log("Profile updated:", values);
    message.success("Hồ sơ của bạn đã được cập nhật thành công!");
    setIsEditing(false);
  };

  return (
    <div className="space-y-6 md:space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-2xl md:text-4xl font-bold text-gray-900">
          Hồ sơ của tôi
        </h1>
        <p className="text-sm md:text-base text-gray-600">
          Quản lý thông tin cá nhân và cài đặt tài khoản
        </p>
      </div>

      {/* Profile Card */}
      <Card className="shadow-lg rounded-lg">
        <div className="flex flex-col md:flex-row md:items-start gap-6 mb-6 pb-6 border-b">
          {/* Avatar Section */}
          <div className="flex flex-col items-center gap-4">
            <Avatar
              size={120}
              icon={<UserOutlined />}
              className="bg-blue-500"
            />
            <Button icon={<CameraOutlined />} size="large" className="w-40">
              Đổi ảnh
            </Button>
          </div>

          {/* User Info */}
          <div className="flex-1">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">
              Nguyễn Văn A
            </h2>
            <p className="text-gray-600 text-base md:text-lg mb-4">
              Học viên tiếng Anh
            </p>

            <div className="space-y-3">
              <div className="flex items-center gap-2 text-gray-700">
                <MailOutlined className="text-blue-500" />
                <span className="text-sm md:text-base">
                  nguyenvana@gmail.com
                </span>
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <PhoneOutlined className="text-blue-500" />
                <span className="text-sm md:text-base">+84 123 456 789</span>
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <EnvironmentOutlined className="text-blue-500" />
                <span className="text-sm md:text-base">Hà Nội, Việt Nam</span>
              </div>
            </div>

            {!isEditing && (
              <Button
                type="primary"
                icon={<EditOutlined />}
                size="large"
                onClick={() => setIsEditing(true)}
                className="mt-6"
              >
                Chỉnh sửa hồ sơ
              </Button>
            )}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 w-full md:w-auto">
            <Card className="text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1 rounded-lg">
              <Statistic
                title={
                  <span className="text-xs md:text-sm text-gray-600">
                    Khóa học
                  </span>
                }
                value={3}
                valueStyle={{
                  color: "#1890ff",
                  fontSize: "24px",
                  fontWeight: "bold",
                }}
                prefix={<BookOutlined className="mr-2" />}
              />
            </Card>
            <Card className="text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1 rounded-lg">
              <Statistic
                title={
                  <span className="text-xs md:text-sm text-gray-600">
                    Điểm trung bình
                  </span>
                }
                value={8.7}
                valueStyle={{
                  color: "#52c41a",
                  fontSize: "24px",
                  fontWeight: "bold",
                }}
                suffix="/10"
                prefix={<TrophyOutlined className="mr-2" />}
              />
            </Card>
          </div>
        </div>

        {/* Profile Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          <div className="p-4 bg-blue-50 rounded-lg">
            <div className="text-xs md:text-sm text-gray-600 mb-2">
              Khóa học đang học
            </div>
            <div className="text-2xl font-bold text-blue-600 mb-2">2</div>
            <Tag color="blue" className="rounded-full">
              Hoạt động
            </Tag>
          </div>
          <div className="p-4 bg-green-50 rounded-lg">
            <div className="text-xs md:text-sm text-gray-600 mb-2">
              Khóa học hoàn thành
            </div>
            <div className="text-2xl font-bold text-green-600 mb-2">1</div>
            <Tag color="green" className="rounded-full">
              Thành công
            </Tag>
          </div>
          <div className="p-4 bg-orange-50 rounded-lg">
            <div className="text-xs md:text-sm text-gray-600 mb-2">
              Bài tập chờ nộp
            </div>
            <div className="text-2xl font-bold text-orange-600 mb-2">2</div>
            <Tag color="orange" className="rounded-full">
              Cần xử lý
            </Tag>
          </div>
          <div className="p-4 bg-purple-50 rounded-lg">
            <div className="text-xs md:text-sm text-gray-600 mb-2">
              Ngày tham gia
            </div>
            <div className="text-2xl font-bold text-purple-600 mb-2">45</div>
            <Tag color="purple" className="rounded-full">
              Ngày
            </Tag>
          </div>
        </div>
      </Card>

      {/* Edit Profile Form */}
      {isEditing && (
        <Card className="shadow-lg rounded-lg">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            Chỉnh sửa thông tin
          </h2>

          <Form
            form={form}
            layout="vertical"
            onFinish={onFinish}
            initialValues={{
              fullName: "Nguyễn Văn A",
              email: "nguyenvana@gmail.com",
              phone: "+84 123 456 789",
              address: "Hà Nội",
              country: "Việt Nam",
              dateOfBirth: "1995-05-15",
              bio: "Tôi là một học viên tiếng Anh đầy nhiệt huyết",
            }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <Form.Item label="Họ và tên đầy đủ" name="fullName" required>
                <Input
                  size="large"
                  className="rounded-lg"
                  prefix={<UserOutlined />}
                />
              </Form.Item>
              <Form.Item label="Email" name="email" required>
                <Input
                  type="email"
                  size="large"
                  className="rounded-lg"
                  prefix={<MailOutlined />}
                />
              </Form.Item>
              <Form.Item label="Số điện thoại" name="phone">
                <Input
                  size="large"
                  className="rounded-lg"
                  prefix={<PhoneOutlined />}
                />
              </Form.Item>
              <Form.Item label="Ngày sinh" name="dateOfBirth">
                <Input type="date" size="large" className="rounded-lg" />
              </Form.Item>
              <Form.Item label="Thành phố" name="address">
                <Input
                  size="large"
                  className="rounded-lg"
                  prefix={<EnvironmentOutlined />}
                />
              </Form.Item>
              <Form.Item label="Quốc gia" name="country">
                <Select
                  size="large"
                  options={[
                    { label: "Việt Nam", value: "Việt Nam" },
                    { label: "Thái Lan", value: "Thái Lan" },
                    { label: "Lào", value: "Lào" },
                    { label: "Campuchia", value: "Campuchia" },
                  ]}
                />
              </Form.Item>
              <Form.Item
                label="Giới thiệu bản thân"
                name="bio"
                className="md:col-span-2"
              >
                <Input.TextArea
                  rows={4}
                  size="large"
                  className="rounded-lg"
                  placeholder="Viết vài dòng về bản thân..."
                />
              </Form.Item>
            </div>

            <div className="flex flex-col md:flex-row justify-end gap-4 pt-6 border-t">
              <Button size="large" onClick={() => setIsEditing(false)}>
                Hủy
              </Button>
              <Button
                type="primary"
                size="large"
                htmlType="submit"
                icon={<SaveOutlined />}
              >
                Lưu thay đổi
              </Button>
            </div>
          </Form>
        </Card>
      )}

      {/* Additional Settings */}
      <Card className="shadow-lg rounded-lg">
        <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
          Cài đặt bảo mật
        </h2>

        <div className="space-y-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between p-4 bg-gray-50 rounded-lg gap-4">
            <div>
              <div className="font-medium text-gray-900">Thay đổi mật khẩu</div>
              <div className="text-sm text-gray-600">
                Cập nhật mật khẩu tài khoản của bạn
              </div>
            </div>
            <Button type="default" size="large" className="md:w-auto w-full">
              Thay đổi
            </Button>
          </div>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between p-4 bg-gray-50 rounded-lg gap-4">
            <div>
              <div className="font-medium text-gray-900">
                Xác thực hai yếu tố
              </div>
              <div className="text-sm text-gray-600">
                Bảo vệ tài khoản của bạn bằng 2FA
              </div>
            </div>
            <Button type="default" size="large" className="md:w-auto w-full">
              Kích hoạt
            </Button>
          </div>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between p-4 bg-gray-50 rounded-lg gap-4">
            <div>
              <div className="font-medium text-gray-900">
                Quản lý phiên đăng nhập
              </div>
              <div className="text-sm text-gray-600">
                Xem tất cả các phiên đang hoạt động
              </div>
            </div>
            <Button type="default" size="large" className="md:w-auto w-full">
              Quản lý
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};
