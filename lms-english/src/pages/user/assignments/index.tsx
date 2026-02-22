import {
  Card,
  Button,
  Tag,
  Input,
  Select,
  Avatar,
  Statistic,
  Badge,
  Table,
} from "antd";
import {
  FileTextOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  SearchOutlined,
  UserOutlined,
  SendOutlined,
  FileOutlined,
} from "@ant-design/icons";
import type { FC } from "react";
import { useState } from "react";
import type { TableColumnsType } from "antd";

interface Assignment {
  key: string;
  title: string;
  course: string;
  teacher: string;
  dueDate: string;
  status: string;
  score: string | null;
  submissionDate: string | null;
}

export const UserAssignments: FC = () => {
  const [searchText, setSearchText] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const columns: TableColumnsType<Assignment> = [
    {
      title: "B�i t?p",
      dataIndex: "title",
      key: "title",
      render: (text, record) => (
        <div>
          <div className="font-medium text-gray-900 flex items-center gap-2">
            <FileOutlined className="text-orange-500" />
            {text}
          </div>
          <div className="text-xs text-gray-500">{record.course}</div>
        </div>
      ),
    },
    {
      title: "Gi�o vi�n",
      dataIndex: "teacher",
      key: "teacher",
      render: (teacher) => (
        <div className="flex items-center gap-2">
          <Avatar size={32} icon={<UserOutlined />} className="bg-blue-500" />
          <span>{teacher}</span>
        </div>
      ),
    },
    {
      title: "H?n ch�t",
      dataIndex: "dueDate",
      key: "dueDate",
      render: (date, record) => {
        const isOverdue =
          new Date(date) < new Date() && record.status === "Chua n?p";
        return (
          <div>
            <div
              className={`font-medium ${isOverdue ? "text-red-600" : "text-gray-900"}`}
            >
              {date}
            </div>
            {isOverdue && (
              <Tag color="red" className="text-xs rounded mt-1">
                Qu� h?n
              </Tag>
            )}
          </div>
        );
      },
    },
    {
      title: "Tr?ng th�i",
      dataIndex: "status",
      key: "status",
      render: (status: string) => {
        const colorMap: Record<string, string> = {
          "�� n?p": "green",
          "Chua n?p": "red",
          "�i?m y�u c?u": "orange",
        };
        return (
          <Tag color={colorMap[status]} className="rounded-full">
            {status}
          </Tag>
        );
      },
    },
    {
      title: "�i?m",
      dataIndex: "score",
      key: "score",
      render: (score) =>
        score ? (
          <div className="font-bold text-green-600 text-lg">{score}/100</div>
        ) : (
          <span className="text-gray-400">Chua ch?m</span>
        ),
    },
    {
      title: "H�nh d?ng",
      key: "action",
      width: 100,
      render: (_, record) =>
        record.status === "Chua n?p" ? (
          <Button
            type="primary"
            size="small"
            icon={<SendOutlined />}
            ghost
            className="border-blue-500 text-blue-500"
          >
            N?p b�i
          </Button>
        ) : (
          <Button type="default" size="small" icon={<FileTextOutlined />}>
            Xem chi ti?t
          </Button>
        ),
    },
  ];

  const data: Assignment[] = [
    {
      key: "1",
      title: "Writing Paragraph",
      course: "English A1",
      teacher: "Nguy?n Van A",
      dueDate: "2025-02-05",
      status: "�� n?p",
      score: "85",
      submissionDate: "2025-02-04",
    },
    {
      key: "2",
      title: "Speaking Practice",
      course: "English A1",
      teacher: "Nguy?n Van A",
      dueDate: "2025-02-10",
      status: "Chua n?p",
      score: null,
      submissionDate: null,
    },
    {
      key: "3",
      title: "Grammar Exercise",
      course: "English A2",
      teacher: "Tr?n Th? B",
      dueDate: "2025-02-08",
      status: "�� n?p",
      score: "92",
      submissionDate: "2025-02-06",
    },
    {
      key: "4",
      title: "Listening Comprehension",
      course: "English A2",
      teacher: "Tr?n Th? B",
      dueDate: "2025-02-12",
      status: "Chua n?p",
      score: null,
      submissionDate: null,
    },
  ];

  const pendingCount = data.filter((a) => a.status === "Chua n?p").length;
  const submittedCount = data.filter((a) => a.status === "�� n?p").length;
  const avgScore =
    data
      .filter((a) => a.score)
      .reduce((sum, a) => sum + parseInt(a.score!), 0) / submittedCount || 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-2xl md:text-4xl font-bold text-gray-900">
          Bài tập của tôi
        </h1>
        <p className="text-sm md:text-base text-gray-600">
          Theo dõi và nộp bài tập của bạn
        </p>
      </div>
      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <Card className="border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 rounded-xl">
          <Statistic
            prefix={<FileTextOutlined className="text-indigo-600" />}
            title="Tổng bài tập"
            value={data.length}
            valueStyle={{
              color: "#6366f1",
              fontSize: "32px",
              fontWeight: "700",
            }}
          />
        </Card>
        <Card className="border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 rounded-xl">
          <Statistic
            prefix={<ClockCircleOutlined className="text-red-500" />}
            title="Chờ nộp"
            value={pendingCount}
            valueStyle={{
              color: "#ef4444",
              fontSize: "32px",
              fontWeight: "700",
            }}
          />
        </Card>
        <Card className="border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 rounded-xl">
          <Statistic
            prefix={<CheckCircleOutlined className="text-emerald-600" />}
            title="Đã nộp"
            value={submittedCount}
            valueStyle={{
              color: "#10b981",
              fontSize: "32px",
              fontWeight: "700",
            }}
          />
        </Card>
        <Card className="border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 rounded-xl">
          <Statistic
            prefix={<Badge color="#ec4899" text="" />}
            title="Điểm trung bình"
            value={avgScore.toFixed(1)}
            valueStyle={{
              color: "#ec4899",
              fontSize: "32px",
              fontWeight: "700",
            }}
            suffix="/100"
          />
        </Card>
      </div>

      {/* Search & Filter */}
      <Card className="border-0 bg-white/80 backdrop-blur-sm shadow-sm rounded-xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <Input
            prefix={<SearchOutlined />}
            placeholder="T�m ki?m b�i t?p..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            size="large"
            className="rounded-lg"
          />
          <Select
            value={filterStatus}
            onChange={setFilterStatus}
            options={[
              { label: "T?t c? tr?ng th�i", value: "all" },
              { label: "Chua n?p", value: "pending" },
              { label: "�� n?p", value: "submitted" },
              { label: "C?n di?m", value: "graded" },
            ]}
            size="large"
          />
        </div>

        {/* Table */}
        <Table
          columns={columns}
          dataSource={data}
          pagination={{
            pageSize: 10,
            showTotal: (total) => `T?ng ${total} b�i t?p`,
            showQuickJumper: true,
          }}
          className="rounded-lg overflow-hidden"
        />
      </Card>
    </div>
  );
};
