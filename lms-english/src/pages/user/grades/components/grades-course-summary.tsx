import { Badge, Card } from 'antd';

export function GradesCourseSummary({ courseSummaryData }: any) {
  return (
    <Card title="Tóm tắt theo khóa học" className="shadow-sm rounded-lg">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {courseSummaryData.map((item: any) => (
          <div key={item.title} className={`p-4 rounded-lg border ${item.cardClass}`}>
            <h3 className="font-bold text-lg text-gray-900 mb-3">{item.title}</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Điểm trung bình:</span>
                <span className={`font-bold ${item.avgClass}`}>{item.avg}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Bài tập nộp:</span>
                <span className={`font-bold ${item.submitClass}`}>{item.submitted}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Trạng thái:</span>
                <Badge status={item.badgeStatus} text={item.badgeText} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
