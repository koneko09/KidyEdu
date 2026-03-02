import { Card, Space, Tag, Typography } from 'antd';

const { Text } = Typography;

export function QuizHostCurrentQuestion({ question }: any) {
  return (
    <Card title="4. Câu hỏi hiện tại" className="!rounded-2xl">
      {question ? (
        <Space direction="vertical">
          <Tag color="blue">Câu #{question.orderNumber + 1}</Tag>
          <Text strong>{question.content || 'Không có nội dung.'}</Text>
          <Text type="secondary">Kết thúc lúc: {question.endsAt || '-'}</Text>
        </Space>
      ) : (
        <Text type="secondary">Chưa có câu hỏi đang chạy.</Text>
      )}
    </Card>
  );
}
