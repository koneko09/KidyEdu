import React from "react";
import {
  Card,
  Table,
  Button,
  Space,
  Tag,
  Avatar,
  Statistic,
  Input,
  Badge,
} from "antd";
import {
  UserOutlined,
  EditOutlined,
  DeleteOutlined,
  SearchOutlined,
  PlusOutlined,
  MailOutlined,
} from "@ant-design/icons";
import type { TableColumnsType } from "antd";

interface Teacher {
  key: string;
  name: string;
  email: string;
  subjects: string;
  courses: number;
  students: number;
}

export const AdminTeachersPage: React.FC = () => {
  const [searchText, setSearchText] = React.useState("");

  const columns: TableColumnsType<Teacher> = [
    {
      title: "Giáo viên",
      dataIndex: "name",
      key: "name",
      render: (text) => (
        <div className="flex items-center gap-3">
          <Avatar size={40} icon={<UserOutlined />} className="bg-green-500" />
          <div>
            <div className="font-medium text-gray-900">{text}</div>
            <div className="text-xs text-gray-500 flex items-center gap-1">
              <MailOutlined /> giao_vien@mail.com
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
      render: (email) => <span className="text-gray-600">{email}</span>,
    },
    {
      title: "Môn dạy",
      dataIndex: "subjects",
      key: "subjects",
      render: (subjects) => (
        <Tag color="blue" className="rounded-full">
          {subjects}
        </Tag>
      ),
    },
    {
      title: "Khóa học",
      dataIndex: "courses",
      key: "courses",
      render: (courses) => (
        <Badge count={courses} style={{ backgroundColor: "#f97316" }} />
      ),
    },
    {
      title: "Học viên",
      dataIndex: "students",
      key: "students",
      render: (students) => (
        <span className="font-medium text-gray-900">{students}</span>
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
            className="border-blue-500 text-blue-500"
          />
          <Button
            danger
            size="small"
            icon={<DeleteOutlined />}
            ghost
            className="border-red-500 text-red-500"
          />
        </Space>
      ),
    },
  ];

  const data: Teacher[] = [
    {
      key: "1",
      name: "Nguyễn Văn GV",
      email: "giao1@mail.com",
      subjects: "Anh văn A1",
      courses: 3,
      students: 45,
    },
    {
      key: "2",
      name: "Trần Thị GV",
      email: "giao2@mail.com",
      subjects: "Anh văn B1",
      courses: 2,
      students: 52,
    },
    {
      key: "3",
      name: "Lê Văn GV",
      email: "giao3@mail.com",
      subjects: "Anh văn A2",
      courses: 4,
      students: 68,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
        <div className="space-y-2">
          <h1 className="text-2xl md:text-4xl font-bold text-gray-900">
            Quản lý giáo viên
          </h1>
          <p className="text-sm md:text-base text-gray-600">
            Quản lý danh sách giáo viên và phân công khóa học
          </p>
        </div>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          size="large"
          className="self-start md:self-auto"
        >
          Thêm giáo viên
        </Button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <Card className="border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 rounded-xl">
          <Statistic
            title={
              <span className="text-sm text-gray-600">Tổng giáo viên</span>
            }
            value={12}
            valueStyle={{
              color: "#10b981",
              fontSize: "28px",
              fontWeight: "700",
            }}
          />
          <Tag color="green" className="rounded-full mt-3">
            ↑ 2 tuyển dụng
          </Tag>
        </Card>
        <Card className="border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 rounded-xl">
          <Statistic
            title={
              <span className="text-sm text-gray-600">Khóa học đang dạy</span>
            }
            value={9}
            valueStyle={{
              color: "#6366f1",
              fontSize: "28px",
              fontWeight: "700",
            }}
          />
          <Tag color="blue" className="rounded-full mt-3">
            7 hoạt động
          </Tag>
        </Card>
        <Card className="border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 rounded-xl">
          <Statistic
            title={
              <span className="text-sm text-gray-600">Học viên được dạy</span>
            }
            value={165}
            valueStyle={{
              color: "#ec4899",
              fontSize: "28px",
              fontWeight: "700",
            }}
          />
          <Tag color="orange" className="rounded-full mt-3">
            Bình quân 13.75/GV
          </Tag>
        </Card>
        <Card className="border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 rounded-xl">
          <Statistic
            title={
              <span className="text-sm text-gray-600">Tỷ lệ nhiệm vụ</span>
            }
            value={100}
            suffix="%"
            valueStyle={{
              color: "#8b5cf6",
              fontSize: "28px",
              fontWeight: "700",
            }}
          />
          <Tag color="purple" className="rounded-full mt-3">
            Đầy đủ
          </Tag>
        </Card>
      </div>

      {/* Search & Table */}
      <Card className="border-0 bg-white/80 backdrop-blur-sm shadow-sm rounded-xl">
        <div className="mb-6">
          <Input
            prefix={<SearchOutlined />}
            placeholder="Tìm kiếm giáo viên theo tên hoặc email..."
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
            showTotal: (total) => `Tổng ${total} giáo viên`,
          }}
          className="rounded-lg overflow-x-auto"
          scroll={{ x: 800 }}
        />
      </Card>
    </div>
  );
};
