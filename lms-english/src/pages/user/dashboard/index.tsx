import { useEffect, type FC } from 'react';
import { Avatar, Badge, Card, Progress, Statistic, Table, Tag } from 'antd';
import {
  ArrowUpOutlined,
  BookOutlined,
  CalendarOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  FireOutlined,
  TeamOutlined,
  TrophyOutlined,
} from '@ant-design/icons';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import type { TableColumnsType } from 'antd';
import { useAuthStore } from '@/lib/store/auth';

/* ─── Mock data ─────────────────────────────────────────── */

const attendanceChartData = [
  { week: 'T2', present: 3, late: 1 },
  { week: 'T3', present: 4, late: 0 },
  { week: 'T4', present: 2, late: 2 },
  { week: 'T5', present: 5, late: 0 },
  { week: 'T6', present: 4, late: 1 },
  { week: 'T7', present: 3, late: 0 },
  { week: 'CN', present: 5, late: 0 },
];

interface UpcomingLesson {
  key: string;
  title: string;
  className: string;
  time: string;
  status: 'live' | 'scheduled';
}

const upcomingLessons: UpcomingLesson[] = [
  {
    key: '1',
    title: 'Grammar: Past Perfect Tense',
    className: 'English B1 - Buổi sáng',
    time: 'Hôm nay 09:00',
    status: 'live',
  },
  {
    key: '2',
    title: 'Listening Practice - Unit 7',
    className: 'English A2 - Nhóm 3',
    time: 'Hôm nay 14:00',
    status: 'scheduled',
  },
  {
    key: '3',
    title: 'Speaking: Daily Conversations',
    className: 'English B2 - Tối',
    time: 'Ngày mai 19:30',
    status: 'scheduled',
  },
  {
    key: '4',
    title: 'Writing: Essay Structure',
    className: 'IELTS Prep - Nhóm 1',
    time: 'Thứ 4 08:00',
    status: 'scheduled',
  },
];

interface RecentClass {
  key: string;
  name: string;
  teacher: string;
  progress: number;
  lastActivity: string;
}

const recentClasses: RecentClass[] = [
  {
    key: '1',
    name: 'English B1 - Buổi sáng',
    teacher: 'Nguyễn Thị Lan',
    progress: 72,
    lastActivity: '2 giờ trước',
  },
  {
    key: '2',
    name: 'English A2 - Nhóm 3',
    teacher: 'Trần Văn Minh',
    progress: 45,
    lastActivity: 'Hôm qua',
  },
  {
    key: '3',
    name: 'IELTS Prep - Nhóm 1',
    teacher: 'Lê Thu Hương',
    progress: 30,
    lastActivity: '3 ngày trước',
  },
];

/* ─── Column definitions ─────────────────────────────────── */

const lessonColumns: TableColumnsType<UpcomingLesson> = [
  {
    title: 'Buổi học',
    dataIndex: 'title',
    key: 'title',
    render: (text, record) => (
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg bg-indigo-50">
          <CalendarOutlined className="text-indigo-500 text-base" />
        </div>
        <div>
          <p className="font-medium text-gray-800 leading-tight">{text}</p>
          <p className="text-xs text-gray-400 mt-0.5">{record.className}</p>
        </div>
      </div>
    ),
  },
  {
    title: 'Thời gian',
    dataIndex: 'time',
    key: 'time',
    render: (text) => (
      <span className="flex items-center gap-1 text-gray-600 text-sm">
        <ClockCircleOutlined className="text-gray-400" />
        {text}
      </span>
    ),
  },
  {
    title: 'Trạng thái',
    dataIndex: 'status',
    key: 'status',
    render: (status: UpcomingLesson['status']) =>
      status === 'live' ? (
        <Badge
          status="processing"
          text={<span className="text-green-600 font-medium">Đang diễn ra</span>}
        />
      ) : (
        <Tag color="blue" className="rounded-full">
          Sắp diễn ra
        </Tag>
      ),
  },
];

const classColumns: TableColumnsType<RecentClass> = [
  {
    title: 'Lớp học',
    dataIndex: 'name',
    key: 'name',
    render: (text, record) => (
      <div className="flex items-center gap-3">
        <Avatar
          size={36}
          icon={<TeamOutlined />}
          className="bg-gradient-to-br from-purple-400 to-indigo-500 flex-shrink-0"
        />
        <div>
          <p className="font-medium text-gray-800 leading-tight">{text}</p>
          <p className="text-xs text-gray-400 mt-0.5">{record.teacher}</p>
        </div>
      </div>
    ),
  },
  {
    title: 'Tiến độ',
    dataIndex: 'progress',
    key: 'progress',
    render: (value: number) => (
      <div className="flex items-center gap-3 min-w-[140px]">
        <Progress
          percent={value}
          size="small"
          showInfo={false}
          strokeColor="#6366f1"
          className="flex-1"
        />
        <span className="text-sm font-semibold text-indigo-600 w-9 text-right">{value}%</span>
      </div>
    ),
  },
  {
    title: 'Hoạt động',
    dataIndex: 'lastActivity',
    key: 'lastActivity',
    render: (text) => <span className="text-xs text-gray-400">{text}</span>,
  },
];

/* ─── Page component ─────────────────────────────────────── */

export const UserDashboardPage: FC = () => {
  const currentUser = useAuthStore((state) => state.currentUser);
  const getCurrentUser = useAuthStore((state) => state.getCurrentUser);
  const displayName =
    [currentUser?.firstName, currentUser?.lastName].filter(Boolean).join(' ') ||
    currentUser?.userName ||
    'bạn';

  useEffect(() => {
    void getCurrentUser();
  }, [getCurrentUser]);

  return (
    <div className="p-6 space-y-6">
      {/* Greeting */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            Xin chào, {displayName} 👋
          </h1>
          <p className="text-gray-500 mt-1 text-sm">Đây là tổng quan học tập của bạn hôm nay.</p>
        </div>
        <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2">
          <FireOutlined className="text-amber-500" />
          <span className="text-sm font-semibold text-amber-700">Chuỗi học: 7 ngày</span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-0 bg-white hover:shadow-md transition-all rounded-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-500 font-medium mb-1">Lớp đang tham gia</p>
              <Statistic
                value={3}
                valueStyle={{ color: '#6366f1', fontSize: '28px', fontWeight: 700 }}
                suffix={<ArrowUpOutlined className="text-green-500 text-xs" />}
              />
              <p className="text-xs text-gray-400 mt-1">+1 mới tháng này</p>
            </div>
            <div className="p-3 rounded-xl bg-indigo-50">
              <TeamOutlined className="text-2xl text-indigo-500" />
            </div>
          </div>
        </Card>

        <Card className="border-0 bg-white hover:shadow-md transition-all rounded-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-500 font-medium mb-1">Buổi học hôm nay</p>
              <Statistic
                value={2}
                valueStyle={{ color: '#8b5cf6', fontSize: '28px', fontWeight: 700 }}
              />
              <p className="text-xs text-gray-400 mt-1">1 đang diễn ra</p>
            </div>
            <div className="p-3 rounded-xl bg-purple-50">
              <CalendarOutlined className="text-2xl text-purple-500" />
            </div>
          </div>
        </Card>

        <Card className="border-0 bg-white hover:shadow-md transition-all rounded-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-500 font-medium mb-1">Buổi đã hoàn thành</p>
              <Statistic
                value={24}
                valueStyle={{ color: '#10b981', fontSize: '28px', fontWeight: 700 }}
              />
              <p className="text-xs text-gray-400 mt-1">Tuần này +3</p>
            </div>
            <div className="p-3 rounded-xl bg-emerald-50">
              <CheckCircleOutlined className="text-2xl text-emerald-500" />
            </div>
          </div>
        </Card>

        <Card className="border-0 bg-white hover:shadow-md transition-all rounded-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-500 font-medium mb-1">Tỷ lệ chuyên cần</p>
              <Statistic
                value={88}
                suffix="%"
                valueStyle={{ color: '#f59e0b', fontSize: '28px', fontWeight: 700 }}
              />
              <p className="text-xs text-gray-400 mt-1">Xuất sắc</p>
            </div>
            <div className="p-3 rounded-xl bg-amber-50">
              <TrophyOutlined className="text-2xl text-amber-500" />
            </div>
          </div>
        </Card>
      </div>

      {/* Chart + quick progress */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card
            title={
              <span className="font-semibold text-gray-700">
                <BookOutlined className="mr-2 text-indigo-400" />
                Điểm danh 7 ngày qua
              </span>
            }
            className="border-0 shadow-sm rounded-xl"
          >
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={attendanceChartData}>
                <defs>
                  <linearGradient id="colorPresent" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorLate" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="week" stroke="#aaa" tick={{ fontSize: 12 }} />
                <YAxis stroke="#aaa" tick={{ fontSize: 12 }} allowDecimals={false} />
                <Tooltip
                  contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb', fontSize: 12 }}
                  formatter={(value, name) => [value, name === 'present' ? 'Đúng giờ' : 'Đi muộn']}
                />
                <Area
                  type="monotone"
                  dataKey="present"
                  stroke="#6366f1"
                  strokeWidth={2}
                  fill="url(#colorPresent)"
                  name="present"
                  dot={{ r: 4, fill: '#6366f1' }}
                />
                <Area
                  type="monotone"
                  dataKey="late"
                  stroke="#f59e0b"
                  strokeWidth={2}
                  fill="url(#colorLate)"
                  name="late"
                  dot={{ r: 4, fill: '#f59e0b' }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </Card>
        </div>

        <Card
          title={
            <span className="font-semibold text-gray-700">
              <TrophyOutlined className="mr-2 text-amber-400" />
              Tiến độ học tập
            </span>
          }
          className="border-0 shadow-sm rounded-xl"
        >
          <div className="space-y-5">
            {recentClasses.map((cls) => (
              <div key={cls.key}>
                <div className="flex justify-between mb-1">
                  <span className="text-sm text-gray-600 truncate max-w-[160px]">{cls.name}</span>
                  <span className="text-sm font-bold text-indigo-600">{cls.progress}%</span>
                </div>
                <Progress
                  percent={cls.progress}
                  size="small"
                  showInfo={false}
                  strokeColor={
                    cls.progress >= 70 ? '#10b981' : cls.progress >= 40 ? '#6366f1' : '#f59e0b'
                  }
                />
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Upcoming lessons */}
      <Card
        title={
          <span className="font-semibold text-gray-700">
            <CalendarOutlined className="mr-2 text-indigo-400" />
            Buổi học sắp tới
          </span>
        }
        className="border-0 shadow-sm rounded-xl"
      >
        <Table
          columns={lessonColumns}
          dataSource={upcomingLessons}
          pagination={false}
          size="middle"
          scroll={{ x: 500 }}
          className="rounded-lg"
        />
      </Card>

      {/* Recent classes */}
      <Card
        title={
          <span className="font-semibold text-gray-700">
            <TeamOutlined className="mr-2 text-purple-400" />
            Lớp học của bạn
          </span>
        }
        className="border-0 shadow-sm rounded-xl"
      >
        <Table
          columns={classColumns}
          dataSource={recentClasses}
          pagination={false}
          size="middle"
          scroll={{ x: 500 }}
          className="rounded-lg"
        />
      </Card>
    </div>
  );
};

export default UserDashboardPage;
