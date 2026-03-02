import { Badge, Card, Statistic } from 'antd';
import { CheckCircleOutlined, ClockCircleOutlined, FileTextOutlined } from '@ant-design/icons';

export const AssignmentStats = ({ stats }: any) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
    <Card className="border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 rounded-xl">
      <Statistic
        prefix={<FileTextOutlined className="text-indigo-600" />}
        title="Tổng bài tập"
        value={stats.totalCount}
        valueStyle={{
          color: '#6366f1',
          fontSize: '32px',
          fontWeight: '700',
        }}
      />
    </Card>
    <Card className="border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 rounded-xl">
      <Statistic
        prefix={<ClockCircleOutlined className="text-red-500" />}
        title="Chờ nộp"
        value={stats.pendingCount}
        valueStyle={{
          color: '#ef4444',
          fontSize: '32px',
          fontWeight: '700',
        }}
      />
    </Card>
    <Card className="border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 rounded-xl">
      <Statistic
        prefix={<CheckCircleOutlined className="text-emerald-600" />}
        title="Đã nộp"
        value={stats.submittedCount}
        valueStyle={{
          color: '#10b981',
          fontSize: '32px',
          fontWeight: '700',
        }}
      />
    </Card>
    <Card className="border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 rounded-xl">
      <Statistic
        prefix={<Badge color="#ec4899" text="" />}
        title="Điểm trung bình"
        value={stats.avgScore.toFixed(1)}
        valueStyle={{
          color: '#ec4899',
          fontSize: '32px',
          fontWeight: '700',
        }}
        suffix="/100"
      />
    </Card>
  </div>
);
