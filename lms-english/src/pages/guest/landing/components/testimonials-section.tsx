import { Card, Row, Col, Typography, Tag, Rate } from 'antd';
import { StarOutlined } from '@ant-design/icons';

const { Title, Paragraph, Text } = Typography;

const testimonials = [
  {
    name: 'Thầy Nguyễn Văn An',
    role: 'Giáo viên Toán - THPT Lê Quý Đôn',
    content:
      'Quiz vui như game! Học sinh háo hức tham gia, tôi dễ dàng theo dõi tiến độ từng em. Không còn phải chấm bài thủ công nữa.',
    avatar: '👨‍🏫',
  },
  {
    name: 'Cô Trần Thị Mai',
    role: 'Giáo viên Văn - Trung tâm Á Châu',
    content:
      'Kho câu hỏi giúp tôi tiết kiệm hàng giờ chuẩn bị bài. Huy hiệu làm học sinh động lực hơn rất nhiều! Các em tranh thủ làm bài để được thưởng.',
    avatar: '👩‍🏫',
  },
  {
    name: 'Em Phạm Minh Tuấn',
    role: 'Học sinh lớp 10A1',
    content:
      'Làm quiz như chơi game ấy! Được huy hiệu vui lắm. Xem bảng xếp hạng rồi cố gắng học để lên top. Học vui hơn trước nhiều.',
    avatar: '👨‍🎓',
  },
];

export const TestimonialsSection = () => {
  return (
    <section className="py-40 px-12 bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <Tag icon={<StarOutlined />} color="gold" className="mb-4">
            Mọi Người Nói Gì
          </Tag>
          <Title level={2} className="text-4xl font-bold mb-4">
            Được yêu thích bởi giáo viên tiếng Anh tiểu học
          </Title>
          <Paragraph className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
            Xem những gì thầy cô giáo tiếng Anh và các em học sinh nói về ClassHub
          </Paragraph>

          {/* Trust Stats */}
          <div className="flex justify-center gap-8 mb-12">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">1,200+</div>
              <div className="text-sm text-gray-600">Giáo viên tiếng Anh</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">80+</div>
              <div className="text-sm text-gray-600">Trường tiểu học</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600">25K+</div>
              <div className="text-sm text-gray-600">Học sinh tiểu học</div>
            </div>
          </div>
        </div>

        <Row gutter={[24, 24]}>
          {testimonials.map((testimonial, index) => (
            <Col xs={24} md={8} key={index}>
              <Card
                className="h-full shadow-lg hover:shadow-xl transition-all duration-300 border-0"
                hoverable
              >
                <div className="mb-6">
                  <Rate value={5} disabled className="text-lg" />
                </div>
                <Paragraph className="text-gray-700 italic mb-8 text-base leading-relaxed">
                  "{testimonial.content}"
                </Paragraph>
                <div className="flex items-center gap-4">
                  <div className="text-6xl">{testimonial.avatar}</div>
                  <div>
                    <Title level={5} className="mb-1">
                      {testimonial.name}
                    </Title>
                    <Text type="secondary" className="text-sm">
                      {testimonial.role}
                    </Text>
                  </div>
                </div>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Trusted By */}
        <div className="mt-16 text-center">
          <Paragraph className="text-gray-600 mb-6">
            Được tin dùng bởi các trường tiểu học & trung tâm tiếng Anh
          </Paragraph>
          <div className="flex justify-center items-center gap-8 flex-wrap">
            {[
              '🏫 TH Nguyễn Du',
              '🎓 TT Anh Ngữ Nhỏ',
              '📚 TH Trưng Vương',
              '🏛️ TH Tây Sơn',
              '📖 TT Kids World',
            ].map((school, i) => (
              <div
                key={i}
                className="px-6 py-3 bg-white rounded-lg shadow-md text-gray-700 font-medium"
              >
                {school}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
