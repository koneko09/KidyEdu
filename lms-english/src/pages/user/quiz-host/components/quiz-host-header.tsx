import { Card, Typography } from 'antd';

const { Title, Text } = Typography;

export function QuizHostHeader() {
  return (
    <Card className="!border-0 !rounded-2xl !bg-gradient-to-r !from-blue-600 !to-indigo-600">
      <div className="py-2">
        <Title level={2} className="!text-white !mb-1">
          Realtime Quiz Host
        </Title>
        <Text className="!text-blue-100">
          Tạo phiên theo phong cách Classroom: có thể chạy live, đặt giờ tự bắt đầu và điều khiển
          next.
        </Text>
      </div>
    </Card>
  );
}
