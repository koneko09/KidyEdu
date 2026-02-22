import {
  Card,
  Button,
  Tag,
  Progress,
  Input,
  Select,
  Avatar,
  Statistic,
} from "antd";
import {
  BookOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  ArrowRightOutlined,
  UserOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import type { FC } from "react";
import { useState } from "react";

interface MyCourse {
  key: string;
  name: string;
  teacher: string;
  progress: number;
  lessons: number;
  completedLessons: number;
  grade: string | null;
  status: string;
}

export const UserMyCourses: FC = () => {
  const [searchText, setSearchText] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const data: MyCourse[] = [
    {
      key: "1",
      name: "English A1",
      teacher: "Nguyễn Văn A",
      progress: 65,
      lessons: 20,
      completedLessons: 13,
      grade: "8.5",
      status: "Đang học",
    },
    {
      key: "2",
      name: "English A2",
      teacher: "Trần Thị B",
      progress: 45,
      lessons: 25,
      completedLessons: 11,
      grade: null,
      status: "Đang học",
    },
    {
      key: "3",
      name: "English B1",
      teacher: "Lê Văn C",
      progress: 100,
      lessons: 30,
      completedLessons: 30,
      grade: "9.0",
      status: "Hoàn thành",
    },
  ];

  return (
    <div className="space-y-6 md:space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-2xl md:text-4xl font-bold text-gray-900">
          Khóa học của tôi
        </h1>
        <p className="text-sm md:text-base text-gray-600">
          Quản lý và theo dõi các khóa học của bạn
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
        <Card className="border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 rounded-xl">
          <Statistic
            prefix={<BookOutlined className="text-indigo-600 mr-2" />}
            title={<span className="text-sm text-gray-600">Tổng khóa học</span>}
            value={3}
            valueStyle={{
              color: "#6366f1",
              fontSize: "28px",
              fontWeight: "700",
            }}
          />
        </Card>
        <Card className="border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 rounded-xl">
          <Statistic
            prefix={<ClockCircleOutlined className="text-amber-600 mr-2" />}
            title={<span className="text-sm text-gray-600">Đang học</span>}
            value={2}
            valueStyle={{
              color: "#ec4899",
              fontSize: "28px",
              fontWeight: "700",
            }}
          />
        </Card>
        <Card className="border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 rounded-xl">
          <Statistic
            prefix={<CheckCircleOutlined className="text-emerald-600 mr-2" />}
            title={<span className="text-sm text-gray-600">Hoàn thành</span>}
            value={1}
            valueStyle={{
              color: "#10b981",
              fontSize: "28px",
              fontWeight: "700",
            }}
          />
        </Card>
      </div>

      {/* Search & Filter */}
      <Card className="border-0 bg-white/80 backdrop-blur-sm shadow-sm rounded-xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            prefix={<SearchOutlined />}
            placeholder="Tìm kiếm khóa học..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            size="large"
            className="rounded-lg"
          />
          <Select
            value={filterStatus}
            onChange={setFilterStatus}
            options={[
              { label: "Tất cả khóa học", value: "all" },
              { label: "Đang học", value: "active" },
              { label: "Hoàn thành", value: "completed" },
            ]}
            size="large"
          />
        </div>
      </Card>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.map((course) => (
          <Card
            key={course.key}
            className="border-0 bg-white/80 backdrop-blur-sm h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-1 rounded-xl"
          >
            {/* Course Header */}
            <div className="mb-4 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-lg md:text-xl font-bold text-gray-900 flex-1">
                  {course.name}
                </h3>
                <Tag
                  color={course.status === "Đang học" ? "blue" : "green"}
                  className="rounded-full whitespace-nowrap"
                >
                  {course.status}
                </Tag>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Avatar
                  size={24}
                  icon={<UserOutlined />}
                  className="bg-indigo-500"
                />
                <span className="text-xs md:text-sm">{course.teacher}</span>
              </div>
            </div>

            {/* Progress Section */}
            <div className="mb-4 p-3 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs md:text-sm font-medium text-gray-700">
                  Tiến độ học tập
                </span>
                <span className="text-sm font-bold text-indigo-600">
                  {course.progress}%
                </span>
              </div>
              <Progress
                percent={course.progress}
                strokeColor="#6366f1"
                showInfo={false}
              />
            </div>

            {/* Course Stats */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="p-2 bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-lg text-center">
                <div className="text-xs text-gray-600 mb-1">Bài học</div>
                <div className="text-base md:text-lg font-bold text-indigo-600">
                  {course.completedLessons}/{course.lessons}
                </div>
              </div>
              <div
                className={`p-2 rounded-lg text-center ${
                  course.grade
                    ? "bg-gradient-to-br from-emerald-50 to-emerald-100"
                    : "bg-gray-50"
                }`}
              >
                <div className="text-xs text-gray-600 mb-1">\u0110iểm</div>
                <div
                  className={`text-base md:text-lg font-bold ${
                    course.grade ? "text-emerald-600" : "text-gray-400"
                  }`}
                >
                  {course.grade ? `${course.grade}/10` : "Chưa có"}
                </div>
              </div>
            </div>

            {/* Action Button */}
            <Button
              type="primary"
              block
              size="large"
              icon={<ArrowRightOutlined />}
              className="font-medium"
            >
              Vào lớp
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
};
