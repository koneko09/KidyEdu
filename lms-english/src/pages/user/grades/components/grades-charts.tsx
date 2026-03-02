import { Card, Progress } from 'antd';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function GradesCharts({ courseGradesData, progressData }: any) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card title="Điểm theo khóa học" className="shadow-sm rounded-lg">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={courseGradesData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="name" stroke="#999" fontSize={12} />
            <YAxis stroke="#999" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #e0e0e0',
                borderRadius: '8px',
              }}
            />
            <Bar dataKey="grade" fill="#1890ff" name="Điểm" />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      <Card title="Tiến độ hoàn thành khóa học" className="shadow-sm rounded-lg">
        <div className="space-y-4">
          {progressData.map((item: any, index: number) => (
            <div key={index}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm md:text-base font-medium text-gray-700">
                  {item.course}
                </span>
                <span className="text-sm font-bold text-blue-600">
                  {item.completed}/{item.total}
                </span>
              </div>
              <Progress percent={item.percent} strokeColor="#1890ff" showInfo={false} />
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
