import {
  Card,
  Button,
  Table,
  Space,
  Tag,
  Input,
  Statistic,
  Badge,
  Select,
  Avatar,
} from "antd";
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  SearchOutlined,
  TeamOutlined,
} from "@ant-design/icons";
import type { FC } from "react";
import { useState } from "react";
import type { TableColumnsType } from "antd";

interface Course {
  key: string;
  name: string;
  code: string;
  teacher: string;
  students: number;
  status: string;
  startDate: string;
  progress: number;
}

export const AdminCoursesPage: FC = () => {
  const [searchText, setSearchText] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const columns: TableColumnsType<Course> = [
    {
      title: "Khóa học",
      dataIndex: "name",
      key: "name",
      render: (text, record) => (
        <div>
          <div className="font-medium text-gray-900">{text}</div>
          <div className="text-xs text-gray-500">{record.code}</div>
        </div>
      ),
    },
    {
      title: "Giáo viên",
      dataIndex: "teacher",
      key: "teacher",
      render: (teacher) => (
        <div className="flex items-center gap-2">
          <Avatar size={32} icon={<TeamOutlined />} className="bg-blue-500" />
          <span>{teacher}</span>
        </div>
      ),
    },
    {
      title: "Học viên",
      dataIndex: "students",
      key: "students",
      render: (students) => (
        <Badge count={students} style={{ backgroundColor: "#1890ff" }} />
      ),
    },
    {
      title: "Ngày bắt đầu",
      dataIndex: "startDate",
      key: "startDate",
      render: (date) => <span className="text-gray-600">{date}</span>,
    },
    {
      title: "Trạng thái",
      dataIndex: "status",
      key: "status",
      render: (status: string) => (
        <Tag
          color={status === "Hoạt động" ? "green" : "error"}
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

  const data: Course[] = [
    {
      key: "1",
      name: "English A1",
      code: "EN-A1-001",
      teacher: "Nguyễn Văn A",
      students: 25,
      status: "Hoạt động",
      startDate: "2025-01-10",
      progress: 65,
    },
    {
      key: "2",
      name: "English A2",
      code: "EN-A2-001",
      teacher: "Trần Thị B",
      students: 28,
      status: "Hoạt động",
      startDate: "2025-01-15",
      progress: 45,
    },
    {
      key: "3",
      name: "English B1",
      code: "EN-B1-001",
      teacher: "Lê Văn C",
      students: 30,
      status: "Hoạt động",
      startDate: "2025-02-01",
      progress: 20,
    },
  ];

  return (
    <div className="space-y-6 md:space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
        <div className="space-y-2">
          <h1 className="text-2xl md:text-4xl font-bold text-gray-900">
            Quản lý khóa học
          </h1>
          <p className="text-sm md:text-base text-gray-600">
            Quản lý tất cả các khóa học tiếng Anh
          </p>
        </div>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          size="large"
          className="self-start md:self-auto"
        >
          Thêm khóa học
        </Button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <Card className="border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 rounded-xl">
          <Statistic
            title={<span className="text-sm text-gray-600">Tổng khóa học</span>}
            value={42}
            valueStyle={{
              color: "#6366f1",
              fontSize: "28px",
              fontWeight: "700",
            }}
          />
          <Tag color="blue" className="rounded-full mt-3">
            ↑ 3 mới
          </Tag>
        </Card>
        <Card className="border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 rounded-xl">
          <Statistic
            title={
              <span className="text-sm text-gray-600">Đang hoạt động</span>
            }
            value={32}
            valueStyle={{
              color: "#10b981",
              fontSize: "28px",
              fontWeight: "700",
            }}
          />
          <Tag color="green" className="rounded-full mt-3">
            76% tổng
          </Tag>
        </Card>
        <Card className="border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 rounded-xl">
          <Statistic
            title={<span className="text-sm text-gray-600">Tổng học viên</span>}
            value={745}
            valueStyle={{
              color: "#ec4899",
              fontSize: "28px",
              fontWeight: "700",
            }}
          />
          <Tag color="orange" className="rounded-full mt-3">
            Bình quân 17.7/khóa
          </Tag>
        </Card>
        <Card className="border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 rounded-xl">
          <Statistic
            title={<span className="text-sm text-gray-600">Hoàn thành</span>}
            value={10}
            valueStyle={{
              color: "#8b5cf6",
              fontSize: "28px",
              fontWeight: "700",
            }}
          />
          <Tag color="purple" className="rounded-full mt-3">
            23% tổng
          </Tag>
        </Card>
      </div>

      {/* Search & Filter */}
      <Card className="border-0 bg-white/80 backdrop-blur-sm shadow-sm rounded-xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 mb-6">
          <Input
            prefix={<SearchOutlined />}
            placeholder="Tìm kiếm khóa học..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="!px-4 !py-2 rounded-lg border-gray-200"
            size="large"
          />
          <Select
            value={filterStatus}
            onChange={setFilterStatus}
            options={[
              { label: "Tất cả trạng thái", value: "all" },
              { label: "Đang hoạt động", value: "active" },
              { label: "Hoàn thành", value: "completed" },
              { label: "Dừng tạm thời", value: "paused" },
            ]}
            size="large"
            className="rounded-lg"
          />
        </div>

        {/* Table */}
        <Table
          columns={columns}
          dataSource={data}
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showTotal: (total) => `Tổng ${total} khóa học`,
            showQuickJumper: true,
          }}
          className="rounded-lg overflow-x-auto"
          scroll={{ x: 800 }}
        />
      </Card>
    </div>
  );
};
