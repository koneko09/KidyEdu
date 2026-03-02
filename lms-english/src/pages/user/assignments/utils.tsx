import { Avatar, Button, Tag } from 'antd';
import { FileOutlined, FileTextOutlined, SendOutlined, UserOutlined } from '@ant-design/icons';
import { ASSIGNMENT_STATUS_COLORS } from './constants';

export const calculateAssignmentStats = (data: any[]) => {
  const pendingCount = data.filter((item) => item.status === 'Chưa nộp').length;
  const submittedCount = data.filter((item) => item.status === 'Đã nộp').length;
  const avgScore =
    data.filter((item) => item.score).reduce((sum, item) => sum + parseInt(item.score, 10), 0) /
      (submittedCount || 1) || 0;

  return {
    totalCount: data.length,
    pendingCount,
    submittedCount,
    avgScore,
  };
};

export const buildAssignmentColumns = () => [
  {
    title: 'Bài tập',
    dataIndex: 'title',
    key: 'title',
    render: (text: any, record: any) => (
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
    title: 'Giáo viên',
    dataIndex: 'teacher',
    key: 'teacher',
    render: (teacher: any) => (
      <div className="flex items-center gap-2">
        <Avatar size={32} icon={<UserOutlined />} className="bg-blue-500" />
        <span>{teacher}</span>
      </div>
    ),
  },
  {
    title: 'Hạn chót',
    dataIndex: 'dueDate',
    key: 'dueDate',
    render: (date: any, record: any) => {
      const isOverdue = new Date(date) < new Date() && record.status === 'Chưa nộp';
      return (
        <div>
          <div className={`font-medium ${isOverdue ? 'text-red-600' : 'text-gray-900'}`}>
            {date}
          </div>
          {isOverdue && (
            <Tag color="red" className="text-xs rounded mt-1">
              Quá hạn
            </Tag>
          )}
        </div>
      );
    },
  },
  {
    title: 'Trạng thái',
    dataIndex: 'status',
    key: 'status',
    render: (status: any) => (
      <Tag
        color={ASSIGNMENT_STATUS_COLORS[status as keyof typeof ASSIGNMENT_STATUS_COLORS]}
        className="rounded-full"
      >
        {status}
      </Tag>
    ),
  },
  {
    title: 'Điểm',
    dataIndex: 'score',
    key: 'score',
    render: (score: any) =>
      score ? (
        <div className="font-bold text-green-600 text-lg">{score}/100</div>
      ) : (
        <span className="text-gray-400">Chưa chấm</span>
      ),
  },
  {
    title: 'Hành động',
    key: 'action',
    width: 120,
    render: (_: any, record: any) =>
      record.status === 'Chưa nộp' ? (
        <Button
          type="primary"
          size="small"
          icon={<SendOutlined />}
          ghost
          className="border-blue-500 text-blue-500"
        >
          Nộp bài
        </Button>
      ) : (
        <Button type="default" size="small" icon={<FileTextOutlined />}>
          Xem chi tiết
        </Button>
      ),
  },
];
