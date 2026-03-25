import { Card, Statistic, Table, Progress, Avatar, Badge, Spin, Alert } from 'antd';
import {
  UserOutlined,
  BookOutlined,
  FileTextOutlined,
  TeamOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
} from '@ant-design/icons';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import type { TableColumnsType } from 'antd';
import { useCallback, useEffect, useState, type FC } from 'react';
import {
  adminDashboardService,
  type AdminDashboardOverview,
  notificationService,
} from '@/api/service';

interface RecentRow {
  key: string;
  action: string;
  user: string;
  timestamp: string;
}

export const AdminDashboard: FC = () => {
  const [loading, setLoading] = useState(true);
  const [overview, setOverview] = useState<AdminDashboardOverview | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await adminDashboardService.getOverview();
      const body = res.data as { isSuccess?: boolean; message?: string; data?: AdminDashboardOverview };
      if (body?.isSuccess === false || !body?.data) {
        setError(body?.message || 'Không tải được dữ liệu dashboard.');
        setOverview(null);
        return;
      }
      setOverview(body.data);
    } catch (e: unknown) {
      const msg = e && typeof e === 'object' && 'message' in e ? String((e as Error).message) : 'Lỗi mạng';
      setError(msg);
      notificationService.error('Dashboard', msg);
      setOverview(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const columns: TableColumnsType<RecentRow> = [
    {
      title: 'Hành động',
      dataIndex: 'action',
      key: 'action',
      render: (text) => <span className="font-medium text-gray-700">{text}</span>,
    },
    {
      title: 'Người dùng',
      dataIndex: 'user',
      key: 'user',
      render: (text) => (
        <div className="flex items-center gap-2">
          <Avatar size={32} icon={<UserOutlined />} className="bg-blue-500" />
          <span>{text}</span>
        </div>
      ),
    },
    {
      title: 'Thời gian',
      dataIndex: 'timestamp',
      key: 'timestamp',
      render: (text) => <span className="text-gray-600">{text}</span>,
    },
  ];

  const d = overview;
  const memberDelta7 =
    d != null ? d.classMembersLast7Days - d.classMembersPrevious7Days : 0;

  const studentActivityPercent =
    d != null && d.totalUsers > 0
      ? Math.min(100, Math.round((d.totalStudents / d.totalUsers) * 100))
      : 0;
  const openClassPercent =
    d != null && d.totalClasses > 0
      ? Math.round((d.openClassesCount / d.totalClasses) * 100)
      : 0;
  const completionPercent = d != null ? Math.round(Number(d.averageAssignmentCompletionPercent)) : 0;

  const tableData: RecentRow[] =
    d?.recentActivities?.map((a) => ({
      key: a.key,
      action: a.action,
      user: a.userDisplay,
      timestamp: a.timestamp,
    })) ?? [];

  return (
    <div className="space-y-6 md:space-y-8">
      <div className="space-y-2">
        <h1 className="text-2xl md:text-4xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-sm md:text-base text-gray-600">
          Tổng quan về hệ thống quản lý lớp học English
        </p>
      </div>

      {error ? (
        <Alert type="error" message={error} showIcon closable onClose={() => setError(null)} />
      ) : null}

      <Spin spinning={loading}>
        {/* Key Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          <Card className="h-full border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 rounded-xl">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="text-xs md:text-sm text-gray-600 font-medium mb-2">Tổng học viên</div>
                <Statistic
                  value={d?.totalStudents ?? 0}
                  suffix={
                    memberDelta7 >= 0 ? (
                      <ArrowUpOutlined className="text-green-500 text-xs" />
                    ) : (
                      <ArrowDownOutlined className="text-orange-500 text-xs" />
                    )
                  }
                  valueStyle={{
                    color: '#6366f1',
                    fontSize: '24px',
                    fontWeight: '700',
                  }}
                />
                <p className="text-xs text-gray-500 mt-2">
                  {memberDelta7 >= 0 ? '+' : ''}
                  {memberDelta7} thành viên lớp (7 ngày vs 7 ngày trước)
                </p>
              </div>
              <div className="p-3 rounded-xl ml-4 bg-gradient-to-br from-indigo-50 to-indigo-100">
                <UserOutlined className="text-2xl md:text-3xl text-indigo-600" />
              </div>
            </div>
          </Card>

          <Card className="h-full border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 rounded-xl">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="text-xs md:text-sm text-gray-600 font-medium mb-2">Tổng khóa học</div>
                <Statistic
                  value={d?.totalClasses ?? 0}
                  suffix={<ArrowUpOutlined className="text-green-500 text-xs" />}
                  valueStyle={{
                    color: '#8b5cf6',
                    fontSize: '24px',
                    fontWeight: '700',
                  }}
                />
                <p className="text-xs text-gray-500 mt-2">
                  +{d?.classesCreatedLast7Days ?? 0} lớp tạo trong 7 ngày qua
                </p>
              </div>
              <div className="p-3 rounded-xl ml-4 bg-gradient-to-br from-purple-50 to-purple-100">
                <BookOutlined className="text-2xl md:text-3xl text-purple-600" />
              </div>
            </div>
          </Card>

          <Card className="h-full border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 rounded-xl">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="text-xs md:text-sm text-gray-600 font-medium mb-2">
                  Bài tập còn thiếu
                </div>
                <Statistic
                  value={d?.pendingAssignmentSlots ?? 0}
                  valueStyle={{
                    color: '#ec4899',
                    fontSize: '24px',
                    fontWeight: '700',
                  }}
                />
                <p className="text-xs text-gray-500 mt-2">Tổng (chưa nộp) theo UserClassStat</p>
              </div>
              <div className="p-3 rounded-xl ml-4 bg-gradient-to-br from-pink-50 to-pink-100">
                <FileTextOutlined className="text-2xl md:text-3xl text-pink-600" />
              </div>
            </div>
          </Card>

          <Card className="h-full border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 rounded-xl">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="text-xs md:text-sm text-gray-600 font-medium mb-2">Giáo viên</div>
                <Statistic
                  value={d?.teacherCount ?? 0}
                  valueStyle={{
                    color: '#10b981',
                    fontSize: '24px',
                    fontWeight: '700',
                  }}
                />
                <p className="text-xs text-gray-500 mt-2">Chủ lớp (distinct)</p>
              </div>
              <div className="p-3 rounded-xl ml-4 bg-gradient-to-br from-emerald-50 to-emerald-100">
                <TeamOutlined className="text-2xl md:text-3xl text-emerald-600" />
              </div>
            </div>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6 md:mt-8">
          <div className="lg:col-span-2">
            <Card
              title="Xu hướng theo tháng (6 tháng gần nhất)"
              className="border-0 bg-white/80 backdrop-blur-sm shadow-sm rounded-xl"
            >
              <ResponsiveContainer width="100%" height={350}>
                <LineChart data={d?.trendLast6Months ?? []}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="name" stroke="#999" />
                  <YAxis stroke="#999" allowDecimals={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#fff',
                      border: '1px solid #e0e0e0',
                      borderRadius: '8px',
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="newClassMembers"
                    stroke="#6366f1"
                    strokeWidth={3}
                    name="Thành viên lớp mới"
                    dot={{ fill: '#6366f1', r: 5 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="newUsers"
                    stroke="#10b981"
                    strokeWidth={3}
                    name="Tài khoản mới"
                    dot={{ fill: '#10b981', r: 5 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="newClasses"
                    stroke="#8b5cf6"
                    strokeWidth={3}
                    name="Lớp mới"
                    dot={{ fill: '#8b5cf6', r: 5 }}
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
                      {d?.totalStudents ?? 0}
                    </span>
                  </div>
                  <Progress percent={studentActivityPercent} size="small" showInfo={false} />
                  <p className="text-xs text-gray-400 mt-1">
                    Tỷ lệ user đã tham gia ít nhất một lớp / tổng user
                  </p>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm md:text-base text-gray-600 font-medium">
                      Khóa học đang mở
                    </span>
                    <span className="text-lg md:text-2xl font-bold text-purple-600">
                      {d?.openClassesCount ?? 0}
                    </span>
                  </div>
                  <Progress percent={openClassPercent} size="small" showInfo={false} />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm md:text-base text-gray-600 font-medium">
                      Tỷ lệ hoàn thành bài tập (TB)
                    </span>
                    <span className="text-lg md:text-2xl font-bold text-pink-600">
                      {completionPercent}%
                    </span>
                  </div>
                  <Progress percent={Math.min(100, completionPercent)} size="small" showInfo={false} />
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
          className="border-0 bg-white/80 backdrop-blur-sm shadow-sm rounded-xl mt-6 md:mt-8"
        >
          <Table
            columns={columns}
            dataSource={tableData}
            pagination={false}
            className="rounded-lg overflow-x-auto"
            scroll={{ x: 600 }}
            locale={{ emptyText: loading ? 'Đang tải...' : 'Chưa có nhật ký.' }}
          />
        </Card>
      </Spin>
    </div>
  );
};
