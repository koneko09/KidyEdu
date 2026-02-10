import { Card, Statistic, Table, Progress, Avatar, Badge } from "antd";
import {
  UserOutlined,
  BookOutlined,
  FileTextOutlined,
  TeamOutlined,
  ArrowUpOutlined,
} from "@ant-design/icons";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import type { FC } from "react";
import type { TableColumnsType } from "antd";

interface RecentActivity {
  key: string;
  action: string;
  user: string;
  timestamp: string;
  type: "created" | "updated" | "completed";
}

export const AdminDashboard: FC = () => {
  // Table columns
  const columns: TableColumnsType<RecentActivity> = [
    {
      title: "Hành động",
      dataIndex: "action",
      key: "action",
      render: (text) => (
        <span className="font-medium text-gray-700">{text}</span>
      ),
    },
    {
      title: "Người dùng",
      dataIndex: "user",
      key: "user",
      render: (text) => (
        <div className="flex items-center gap-2">
          <Avatar size={32} icon={<UserOutlined />} className="bg-blue-500" />
          <span>{text}</span>
        </div>
      ),
    },
    {
      title: "Thời gian",
      dataIndex: "timestamp",
      key: "timestamp",
      render: (text) => <span className="text-gray-600">{text}</span>,
    },
  ];

  // Mock data
  const recentActivities: RecentActivity[] = [
    {
      key: "1",
      action: "Tạo khóa học mới: English A1",
      user: "Admin",
      timestamp: "Hôm nay 10:30",
      type: "created",
    },
    {
      key: "2",
      action: "Thêm 15 học viên vào lớp B1",
      user: "Giáo viên Nguyễn",
      timestamp: "Hôm nay 09:15",
      type: "updated",
    },
    {
      key: "3",
      action: "Hoàn thành đánh giá Unit 5",
      user: "Giáo viên Trần",
      timestamp: "Hôm qua 15:45",
      type: "completed",
    },
  ];

  const chartData = [
    { name: "Tháng 1", students: 240, completed: 80, active: 160 },
    { name: "Tháng 2", students: 280, completed: 95, active: 185 },
    { name: "Tháng 3", students: 320, completed: 120, active: 200 },
    { name: "Tháng 4", students: 350, completed: 140, active: 210 },
    { name: "Tháng 5", students: 400, completed: 180, active: 220 },
    { name: "Tháng 6", students: 450, completed: 220, active: 230 },
  ];

  return (
    <div className="space-y-6 md:space-y-8">
      {/* Page Header */}
      <div className="space-y-2">
        <h1 className="text-2xl md:text-4xl font-bold text-gray-900">
          Dashboard
        </h1>
        <p className="text-sm md:text-base text-gray-600">
          Tổng quan về hệ thống quản lý lớp học English
        </p>
      </div>

      {/* Key Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {/* Total Students */}
        <Card className="h-full border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 rounded-xl">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <div className="text-xs md:text-sm text-gray-600 font-medium mb-2">
                Tổng học viên
              </div>
              <Statistic
                value={245}
                suffix={<ArrowUpOutlined className="text-green-500 text-xs" />}
                valueStyle={{
                  color: "#6366f1",
                  fontSize: "24px",
                  fontWeight: "700",
                }}
              />
              <p className="text-xs text-gray-500 mt-2">+12 từ tuần trước</p>
            </div>
            <div className="p-3 rounded-xl ml-4 bg-gradient-to-br from-indigo-50 to-indigo-100">
              <UserOutlined className="text-2xl md:text-3xl text-indigo-600" />
            </div>
          </div>
        </Card>

        {/* Total Courses */}
        <Card className="h-full border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 rounded-xl">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <div className="text-xs md:text-sm text-gray-600 font-medium mb-2">
                Tổng khóa học
              </div>
              <Statistic
                value={42}
                suffix={<ArrowUpOutlined className="text-green-500 text-xs" />}
                valueStyle={{
                  color: "#8b5cf6",
                  fontSize: "24px",
                  fontWeight: "700",
                }}
              />
              <p className="text-xs text-gray-500 mt-2">+3 khóa mới</p>
            </div>
            <div className="p-3 rounded-xl ml-4 bg-gradient-to-br from-purple-50 to-purple-100">
              <BookOutlined className="text-2xl md:text-3xl text-purple-600" />
            </div>
          </div>
        </Card>

        {/* Pending Assignments */}
        <Card className="h-full border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 rounded-xl">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <div className="text-xs md:text-sm text-gray-600 font-medium mb-2">
                Bài tập chờ chấm
              </div>
              <Statistic
                value={28}
                valueStyle={{
                  color: "#ec4899",
                  fontSize: "24px",
                  fontWeight: "700",
                }}
              />
              <p className="text-xs text-gray-500 mt-2">Cần xử lý ngay</p>
            </div>
            <div className="p-3 rounded-xl ml-4 bg-gradient-to-br from-pink-50 to-pink-100">
              <FileTextOutlined className="text-2xl md:text-3xl text-pink-600" />
            </div>
          </div>
        </Card>

        {/* Teachers */}
        <Card className="h-full border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 rounded-xl">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <div className="text-xs md:text-sm text-gray-600 font-medium mb-2">
                Giáo viên
              </div>
              <Statistic
                value={12}
                valueStyle={{
                  color: "#10b981",
                  fontSize: "24px",
                  fontWeight: "700",
                }}
              />
              <p className="text-xs text-gray-500 mt-2">Tất cả hoạt động</p>
            </div>
            <div className="p-3 rounded-xl ml-4 bg-gradient-to-br from-emerald-50 to-emerald-100">
              <TeamOutlined className="text-2xl md:text-3xl text-emerald-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card
            title="Xu hướng đăng ký học viên"
            className="border-0 bg-white/80 backdrop-blur-sm shadow-sm rounded-xl"
          >
            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" stroke="#999" />
                <YAxis stroke="#999" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #e0e0e0",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="students"
                  stroke="#6366f1"
                  strokeWidth={3}
                  name="Tổng đăng ký"
                  dot={{ fill: "#6366f1", r: 5 }}
                />
                <Line
                  type="monotone"
                  dataKey="active"
                  stroke="#10b981"
                  strokeWidth={3}
                  name="Đang học"
                  dot={{ fill: "#10b981", r: 5 }}
                />
                <Line
                  type="monotone"
                  dataKey="completed"
                  stroke="#8b5cf6"
                  strokeWidth={3}
                  name="Hoàn thành"
                  dot={{ fill: "#8b5cf6", r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </div>

        <div>
          <Card
            title="Thống kê nhanh"
            className="border-0 bg-white/80 backdrop-blur-sm shadow-sm h-full rounded-xl"
          >
            <div className="space-y-5">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm md:text-base text-gray-600 font-medium">
                    Học viên hoạt động
                  </span>
                  <span className="text-lg md:text-2xl font-bold text-indigo-600">
                    220
                  </span>
                </div>
                <Progress percent={90} size="small" showInfo={false} />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm md:text-base text-gray-600 font-medium">
                    Khóa học đang chạy
                  </span>
                  <span className="text-lg md:text-2xl font-bold text-purple-600">
                    32
                  </span>
                </div>
                <Progress percent={76} size="small" showInfo={false} />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm md:text-base text-gray-600 font-medium">
                    Tỷ lệ hoàn thành
                  </span>
                  <span className="text-lg md:text-2xl font-bold text-pink-600">
                    68%
                  </span>
                </div>
                <Progress percent={68} size="small" showInfo={false} />
              </div>

              <div className="pt-4 border-t border-gray-200">
                <div className="flex items-center justify-between">
                  <span className="text-sm md:text-base text-gray-600 font-medium">
                    Sức khỏe hệ thống
                  </span>
                  <Badge status="success" text="Tốt" />
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Recent Activity */}
      <Card
        title="Hoạt động gần đây"
        className="border-0 bg-white/80 backdrop-blur-sm shadow-sm rounded-xl"
      >
        <Table
          columns={columns}
          dataSource={recentActivities}
          pagination={false}
          className="rounded-lg overflow-x-auto"
          scroll={{ x: 600 }}
        />
      </Card>
    </div>
  );
};
