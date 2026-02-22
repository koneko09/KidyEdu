import { Card, Table, Badge, Tag, Statistic, Progress } from "antd";
import {
  TrophyOutlined,
  BookOutlined,
  CheckCircleOutlined,
} from "@ant-design/icons";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import type { FC } from "react";
import type { TableColumnsType } from "antd";

interface Grade {
  key: string;
  course: string;
  assignment: string;
  grade: number;
  maxScore: number;
  status: string;
  submittedDate: string;
}

export const UserGradesPage: FC = () => {
  const courseGradesData = [
    { name: "English A1", grade: 8.5, max: 10 },
    { name: "English A2", grade: 7.8, max: 10 },
    { name: "English B1", grade: 9.0, max: 10 },
  ];

  const progressData = [
    { course: "English A1", completed: 13, total: 20, percent: 65 },
    { course: "English A2", completed: 11, total: 25, percent: 44 },
    { course: "English B1", completed: 30, total: 30, percent: 100 },
  ];

  const columns: TableColumnsType<Grade> = [
    {
      title: "Khóa học",
      dataIndex: "course",
      key: "course",
      render: (text) => (
        <span className="font-medium text-gray-900">{text}</span>
      ),
    },
    {
      title: "Bài tập",
      dataIndex: "assignment",
      key: "assignment",
      render: (text) => <span className="text-gray-700">{text}</span>,
    },
    {
      title: "Điểm",
      dataIndex: "grade",
      key: "grade",
      render: (grade, record) => (
        <div className="font-bold">
          <span className={grade >= 7 ? "text-green-600" : "text-orange-600"}>
            {grade}/{record.maxScore}
          </span>
        </div>
      ),
    },
    {
      title: "Trạng thái",
      dataIndex: "status",
      key: "status",
      render: (status: string) => {
        const colorMap: Record<string, string> = {
          "Xuất sắc": "green",
          Tốt: "blue",
          "Bình thường": "orange",
          "Cần cải thiện": "red",
        };
        return (
          <Tag color={colorMap[status]} className="rounded-full">
            {status}
          </Tag>
        );
      },
    },
    {
      title: "Ngày nộp",
      dataIndex: "submittedDate",
      key: "submittedDate",
      render: (date) => <span className="text-gray-600">{date}</span>,
    },
  ];

  const gradeData: Grade[] = [
    {
      key: "1",
      course: "English A1",
      assignment: "Writing Paragraph",
      grade: 85,
      maxScore: 100,
      status: "Tốt",
      submittedDate: "2025-02-04",
    },
    {
      key: "2",
      course: "English A1",
      assignment: "Listening Test 1",
      grade: 92,
      maxScore: 100,
      status: "Xuất sắc",
      submittedDate: "2025-02-02",
    },
    {
      key: "3",
      course: "English A2",
      assignment: "Grammar Exercise",
      grade: 78,
      maxScore: 100,
      status: "Bình thường",
      submittedDate: "2025-02-06",
    },
    {
      key: "4",
      course: "English B1",
      assignment: "Presentation",
      grade: 90,
      maxScore: 100,
      status: "Xuất sắc",
      submittedDate: "2025-01-30",
    },
  ];

  const avgGrade = (
    gradeData.reduce((sum, g) => sum + g.grade, 0) / gradeData.length
  ).toFixed(1);

  return (
    <div className="space-y-6 md:space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-2xl md:text-4xl font-bold text-gray-900">
          Điểm số của tôi
        </h1>
        <p className="text-sm md:text-base text-gray-600">
          Xem điểm số và tiến độ học tập của bạn
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 rounded-lg">
          <Statistic
            prefix={<TrophyOutlined className="text-yellow-500 mr-2" />}
            title={
              <span className="text-sm text-gray-600">Điểm trung bình</span>
            }
            value={parseFloat(avgGrade)}
            valueStyle={{
              color: "#faad14",
              fontSize: "28px",
              fontWeight: "bold",
            }}
            suffix="/100"
          />
        </Card>
        <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 rounded-lg">
          <Statistic
            prefix={<CheckCircleOutlined className="text-green-500 mr-2" />}
            title={
              <span className="text-sm text-gray-600">Bài tập hoàn thành</span>
            }
            value={gradeData.length}
            valueStyle={{
              color: "#52c41a",
              fontSize: "28px",
              fontWeight: "bold",
            }}
          />
        </Card>
        <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 rounded-lg">
          <Statistic
            prefix={<BookOutlined className="text-blue-500 mr-2" />}
            title={
              <span className="text-sm text-gray-600">Khóa học hoàn thành</span>
            }
            value={1}
            valueStyle={{
              color: "#1890ff",
              fontSize: "28px",
              fontWeight: "bold",
            }}
          />
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Grade Distribution */}
        <Card title="Điểm theo khóa học" className="shadow-sm rounded-lg">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={courseGradesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" stroke="#999" fontSize={12} />
              <YAxis stroke="#999" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "1px solid #e0e0e0",
                  borderRadius: "8px",
                }}
              />
              <Bar dataKey="grade" fill="#1890ff" name="Điểm" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Progress Chart */}
        <Card
          title="Tiến độ hoàn thành khóa học"
          className="shadow-sm rounded-lg"
        >
          <div className="space-y-4">
            {progressData.map((item, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm md:text-base font-medium text-gray-700">
                    {item.course}
                  </span>
                  <span className="text-sm font-bold text-blue-600">
                    {item.completed}/{item.total}
                  </span>
                </div>
                <Progress
                  percent={item.percent}
                  strokeColor="#1890ff"
                  showInfo={false}
                />
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Grade Table */}
      <Card title="Bảng điểm chi tiết" className="shadow-sm rounded-lg">
        <Table
          columns={columns}
          dataSource={gradeData}
          pagination={{
            pageSize: 10,
            showTotal: (total) => `Tổng ${total} bài tập`,
          }}
          className="rounded-lg overflow-x-auto"
          scroll={{ x: 800 }}
        />
      </Card>

      {/* Course Summary */}
      <Card title="Tóm tắt theo khóa học" className="shadow-sm rounded-lg">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
            <h3 className="font-bold text-lg text-gray-900 mb-3">English A1</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Điểm trung bình:</span>
                <span className="font-bold text-blue-600">8.5/10</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Bài tập nộp:</span>
                <span className="font-bold text-green-600">13/20</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Trạng thái:</span>
                <Badge status="success" text="Đang học" />
              </div>
            </div>
          </div>

          <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
            <h3 className="font-bold text-lg text-gray-900 mb-3">English A2</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Điểm trung bình:</span>
                <span className="font-bold text-orange-600">7.8/10</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Bài tập nộp:</span>
                <span className="font-bold text-yellow-600">11/25</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Trạng thái:</span>
                <Badge status="processing" text="Đang học" />
              </div>
            </div>
          </div>

          <div className="p-4 bg-green-50 rounded-lg border border-green-200">
            <h3 className="font-bold text-lg text-gray-900 mb-3">English B1</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Điểm trung bình:</span>
                <span className="font-bold text-green-600">9.0/10</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Bài tập nộp:</span>
                <span className="font-bold text-green-600">30/30</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Trạng thái:</span>
                <Badge status="success" text="Hoàn thành" />
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};
