import { Card, Statistic } from 'antd';
import { TrophyOutlined, BookOutlined, CheckCircleOutlined } from '@ant-design/icons';

export function GradesStatistics({ avgGrade, completedAssignments }: any) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
      <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 rounded-lg">
        <Statistic
          prefix={<TrophyOutlined className="text-yellow-500 mr-2" />}
          title={<span className="text-sm text-gray-600">Điểm trung bình</span>}
          value={avgGrade}
          valueStyle={{
            color: '#faad14',
            fontSize: '28px',
            fontWeight: 'bold',
          }}
          suffix="/100"
        />
      </Card>

      <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 rounded-lg">
        <Statistic
          prefix={<CheckCircleOutlined className="text-green-500 mr-2" />}
          title={<span className="text-sm text-gray-600">Bài tập hoàn thành</span>}
          value={completedAssignments}
          valueStyle={{
            color: '#52c41a',
            fontSize: '28px',
            fontWeight: 'bold',
          }}
        />
      </Card>

      <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 rounded-lg">
        <Statistic
          prefix={<BookOutlined className="text-blue-500 mr-2" />}
          title={<span className="text-sm text-gray-600">Khóa học hoàn thành</span>}
          value={1}
          valueStyle={{
            color: '#1890ff',
            fontSize: '28px',
            fontWeight: 'bold',
          }}
        />
      </Card>
    </div>
  );
}
