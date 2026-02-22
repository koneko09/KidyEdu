import { Row, Col, Typography, Tag } from 'antd';
import { RocketOutlined } from '@ant-design/icons';

const { Title, Paragraph } = Typography;

const steps = [
  {
    title: 'Đăng Nhập',
    desc: 'Tạo tài khoản giáo viên miễn phí trong 1 phút',
    icon: '1',
    emoji: '🔐',
  },
  {
    title: 'Tạo Lớp Tiếng Anh',
    desc: 'Nhập tên lớp, chia sẻ mã lớp cho các em tiểu học',
    icon: '2',
    emoji: '🏫',
  },
  {
    title: 'Bắt Đầu Dạy',
    desc: 'Quiz từ vựng, huy hiệu thưởng - các em học vui!',
    icon: '3',
    emoji: '🚀',
  },
];

export const HowItWorksSection = () => {
  return (
    <section className="py-40 px-12 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <Tag icon={<RocketOutlined />} color="purple" className="mb-4">
            Dễ Như Ăn Bánh
          </Tag>
          <Title level={2} className="text-4xl font-bold mb-4">
            Bắt đầu trong 3 bước đơn giản
          </Title>
          <Paragraph className="text-lg text-gray-600 max-w-2xl mx-auto">
            Đăng nhập, tạo lớp tiếng Anh, và bắt đầu dạy ngay. Các em học vui như chơi game.
          </Paragraph>
        </div>

        <Row gutter={[32, 32]} className="relative">
          {steps.map((step, index) => (
            <Col xs={24} sm={12} lg={8} key={index}>
              <div className="text-center">
                <div className="text-5xl mb-4">{step.emoji}</div>
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 text-white flex items-center justify-center text-2xl font-bold mx-auto mb-4 shadow-lg">
                  {step.icon}
                </div>
                <Title level={4} className="mb-2">
                  {step.title}
                </Title>
                <Paragraph className="text-gray-600 mb-0">{step.desc}</Paragraph>
              </div>
            </Col>
          ))}
        </Row>
      </div>
    </section>
  );
};
