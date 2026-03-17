import { Card, Row, Col, Typography, Tag, Button, Divider, Space } from 'antd';
import { CheckCircleOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

const { Title, Paragraph } = Typography;

const pricingPlans = [
  {
    name: 'Miễn Phí',
    price: '0đ',
    description: 'Dành cho giáo viên tiếng Anh cá nhân',
    features: [
      'Tối đa 3 lớp tiếng Anh',
      'Tối đa 50 học sinh tiểu học',
      'Kho từ vựng cơ bản theo chủ đề',
      'Quiz từ vựng đơn giản',
      'Báo cáo cơ bản',
    ],
  },
  {
    name: 'Chuyên Nghiệp',
    price: '299K',
    period: '/ tháng',
    description: 'Cho giáo viên & trung tâm tiếng Anh',
    features: [
      'Không giới hạn lớp học',
      'Tối đa 500 học sinh',
      'Kho từ vựng đầy đủ tất cả chủ đề',
      'Quiz vui nhộn không giới hạn',
      'Huy hiệu & thưởng động lực',
      'Video phát âm chuẩn',
      'Báo cáo chi tiết cho phụ huynh',
      'Hỗ trợ ưu tiên',
    ],
    popular: true,
  },
  {
    name: 'Trường Tiểu Học',
    price: 'Liên Hệ',
    description: 'Cho trường tiểu học & tổ chức lớn',
    features: [
      'Không giới hạn mọi tính năng',
      'Tùy chỉnh chương trình tiếng Anh',
      'Báo cáo toàn trường',
      'Tích hợp hệ thống sẵn có',
      'Hỗ trợ 24/7',
      'Đào tạo giáo viên miễn phí',
    ],
  },
];

export const PricingSection = () => {
  const navigate = useNavigate();

  return (
    <section className="py-40 px-12 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <Tag icon={<CheckCircleOutlined />} color="green" className="mb-4">
            Giá Cả Rõ Ràng
          </Tag>
          <Title level={2} className="text-4xl font-bold mb-4">
            Chọn gói phù hợp với bạn
          </Title>
          <Paragraph className="text-lg text-gray-600 max-w-2xl mx-auto">
            Bắt đầu miễn phí. Nâng cấp khi cần thêm tính năng. Hủy bất cứ lúc nào.
          </Paragraph>
        </div>

        <Row gutter={[24, 24]} align="stretch">
          {pricingPlans.map((plan, index) => (
            <Col xs={24} md={8} key={index}>
              <Card
                className={`h-full shadow-lg hover:shadow-2xl transition-all duration-300 ${
                  plan.popular
                    ? 'border-2 border-blue-500 relative scale-105 shadow-2xl'
                    : 'border-1 border-gray-200'
                }`}
                hoverable
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Tag color="blue" className="text-base py-1 px-4 font-semibold">
                      Phổ Biến Nhất
                    </Tag>
                  </div>
                )}
                <div className="mb-6">
                  <Title level={3} className="mb-2">
                    {plan.name}
                  </Title>
                  <Paragraph className="text-gray-600 text-sm mb-4">{plan.description}</Paragraph>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                    {plan.period && <span className="text-gray-600">{plan.period}</span>}
                  </div>
                  <Button
                    type={plan.popular ? 'primary' : 'default'}
                    size="large"
                    block
                    onClick={() => navigate('/login')}
                    className="mb-6"
                  >
                    Bắt Đầu
                  </Button>
                </div>
                <Divider />
                <Space orientation="vertical" className="w-full">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start">
                      <CheckCircleOutlined className="text-green-500 mr-2 flex-shrink-0 mt-1" />
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </div>
                  ))}
                </Space>
              </Card>
            </Col>
          ))}
        </Row>
      </div>
    </section>
  );
};
