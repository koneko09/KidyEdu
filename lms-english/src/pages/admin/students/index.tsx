import React from "react";
import { Card, Button, Table, Space, Tag, Input, Avatar, Badge } from "antd";
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  SearchOutlined,
  PhoneOutlined,
  UserOutlined,
} from "@ant-design/icons";
import type { TableColumnsType } from "antd";

interface Student {
  key: string;
  name: string;
  email: string;
  phone: string;
  courses: number;
  status: string;
  joinDate: string;
}

export const AdminStudentsPage: React.FC = () => {
  const [searchText, setSearchText] = React.useState("");

  const columns: TableColumnsType<Student> = [
    {
      title: "Học viên",
      dataIndex: "name",
      key: "name",
      render: (text, record) => (
        <div className="flex items-center gap-3">
          <Avatar size={40} icon={<UserOutlined />} className="bg-blue-500" />
          <div>
            <div className="font-medium text-gray-900">{text}</div>
            <div className="text-xs text-gray-500">{record.email}</div>
          </div>
        </div>
      ),
    },
    {
      title: "Điện thoại",
      dataIndex: "phone",
      key: "phone",
      render: (phone) => (
        <div className="flex items-center gap-2 text-gray-600">
          <PhoneOutlined />
          {phone}
        </div>
      ),
    },
    {
      title: "Khóa học",
      dataIndex: "courses",
      key: "courses",
      render: (courses) => (
        <Badge count={courses} style={{ backgroundColor: "#1890ff" }} />
      ),
    },
    {
      title: "Ngày tham gia",
      dataIndex: "joinDate",
      key: "joinDate",
      render: (date) => <span className="text-gray-600">{date}</span>,
    },
    {
      title: "Trạng thái",
      dataIndex: "status",
      key: "status",
      render: (status: string) => (
        <Tag
          color={status === "Hoạt động" ? "green" : "default"}
          className="rounded-full"
        >
          {status}
        </Tag>
      ),
    },
    {
      title: "Hành động",
      key: "action",
      width: 120,
      render: () => (
        <Space size="small">
          <Button
            type="primary"
            size="small"
            icon={<EditOutlined />}
            ghost
            className="border-blue-500 text-blue-500 hover:bg-blue-50"
          />
          <Button
            danger
            size="small"
            icon={<DeleteOutlined />}
            ghost
            className="border-red-500 text-red-500 hover:bg-red-50"
          />
        </Space>
      ),
    },
  ];

  const data: Student[] = [
    {
      key: "1",
      name: "Nguyễn Văn A",
      email: "nguyenvana@email.com",
      phone: "0123456789",
      courses: 2,
      status: "Hoạt động",
      joinDate: "2024-12-15",
    },
    {
      key: "2",
      name: "Trần Thị B",
      email: "tranthib@email.com",
      phone: "0987654321",
      courses: 3,
      status: "Hoạt động",
      joinDate: "2024-11-20",
    },
    {
      key: "3",
      name: "Lê Văn C",
      email: "levanc@email.com",
      phone: "0912345678",
      courses: 1,
      status: "Hoạt động",
      joinDate: "2024-12-05",
    },
    {
      key: "4",
      name: "Hoàng Thị D",
      email: "hoangthid@email.com",
      phone: "0898765432",
      courses: 2,
      status: "Hoạt động",
      joinDate: "2024-12-10",
    },
  ];

  return (
    <div className="space-y-6 md:space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
        <div className="space-y-2">
          <h1 className="text-2xl md:text-4xl font-bold text-gray-900">
            Quản lý học viên
          </h1>
          <p className="text-sm md:text-base text-gray-600">
            Quản lý và theo dõi thông tin học viên
          </p>
        </div>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          size="large"
          className="self-start md:self-auto"
        >
          Thêm học viên
        </Button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <Card className="border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 rounded-xl">
          <div className="space-y-2">
            <div className="text-xs md:text-sm text-gray-600 font-medium">
              Tổng học viên
            </div>
            <div className="text-3xl md:text-4xl font-bold text-indigo-600">
              245
            </div>
            <Tag color="blue" className="rounded-full">
              ↑ 8 tuần này
            </Tag>
          </div>
        </Card>
        <Card className="border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 rounded-xl">
          <div className="space-y-2">
            <div className="text-xs md:text-sm text-gray-600 font-medium">
              Hoạt động
            </div>
            <div className="text-3xl md:text-4xl font-bold text-emerald-600">
              220
            </div>
            <Tag color="green" className="rounded-full">
              90% tích cực
            </Tag>
          </div>
        </Card>
        <Card className="border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 rounded-xl">
          <div className="space-y-2">
            <div className="text-xs md:text-sm text-gray-600 font-medium">
              Tạm dừng
            </div>
            <div className="text-3xl md:text-4xl font-bold text-amber-600">
              25
            </div>
            <Tag color="orange" className="rounded-full">
              10% bị gián đoạn
            </Tag>
          </div>
        </Card>
        <Card className="border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 rounded-xl">
          <div className="space-y-2">
            <div className="text-xs md:text-sm text-gray-600 font-medium">
              Mới hôm nay
            </div>
            <div className="text-3xl md:text-4xl font-bold text-purple-600">
              5
            </div>
            <Tag color="purple" className="rounded-full">
              +1 từ hôm qua
            </Tag>
          </div>
        </Card>
      </div>

      {/* Search & Table */}
      <Card className="border-0 bg-white/80 backdrop-blur-sm shadow-sm rounded-xl">
        <div className="mb-6">
          <Input
            prefix={<SearchOutlined />}
            placeholder="Tìm kiếm học viên theo tên, email hoặc điện thoại..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="!px-4 !py-2 rounded-lg border-gray-200"
            size="large"
          />
        </div>
        <Table
          columns={columns}
          dataSource={data}
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showTotal: (total) => `Tổng ${total} học viên`,
          }}
          className="rounded-lg overflow-x-auto"
          scroll={{ x: 600 }}
        />
      </Card>
    </div>
  );
};
