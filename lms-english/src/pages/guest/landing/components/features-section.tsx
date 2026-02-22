import { Card, Row, Col, Typography, Tag } from 'antd';
import {
  CheckCircleOutlined,
  BookOutlined,
  ThunderboltOutlined,
  DatabaseOutlined,
  TrophyOutlined,
  VideoCameraOutlined,
  CalendarOutlined,
  BarChartOutlined,
  CreditCardOutlined,
  LockOutlined,
} from '@ant-design/icons';

const { Title, Paragraph } = Typography;

const features = [
  {
    icon: <BookOutlined className="text-2xl" />,
    title: 'Quản Lý Lớp Tiếng Anh',
    description:
      'Tạo lớp học tiếng Anh cho các em tiểu học. Theo dõi tiến độ từ vựng, ngữ pháp, phát âm của từng em',
    color: 'from-blue-500 to-blue-600',
  },
  {
    icon: <ThunderboltOutlined className="text-2xl" />,
    title: 'Quiz Từ Vựng Vui Nhộn',
    description:
      'Các em thi đua học từ vựng như chơi game! Nhìn hình đoán từ, nghe âm thanh chọn đáp án. Kết quả ngay lập tức',
    color: 'from-yellow-500 to-orange-600',
  },
  {
    icon: <DatabaseOutlined className="text-2xl" />,
    title: 'Kho Từ Vựng & Bài Tập',
    description:
      'Ngân hàng từ vựng theo chủ đề: động vật, màu sắc, gia đình, trường học... Tạo bài tập nhanh chóng',
    color: 'from-green-500 to-green-600',
  },
  {
    icon: <TrophyOutlined className="text-2xl" />,
    title: 'Huy Hiệu & Thưởng',
    description:
      'Các em nhận huy hiệu khi học xong mỗi bài. Sao vàng, cúp, huy chương tạo động lực học tập',
    color: 'from-purple-500 to-pink-600',
  },
  {
    icon: <VideoCameraOutlined className="text-2xl" />,
    title: 'Học Phát Âm Online',
    description:
      'Video hướng dẫn phát âm chuẩn. Các em có thể xem lại nhiều lần tại nhà. Phụ huynh cùng học với con',
    color: 'from-red-500 to-rose-600',
  },
  {
    icon: <CalendarOutlined className="text-2xl" />,
    title: 'Điểm Danh Tự Động',
    description:
      'Không cần gọi tên từng em. Hệ thống tự điểm danh. Thông báo cho phụ huynh nếu em vắng học',
    color: 'from-cyan-500 to-blue-600',
  },
  {
    icon: <BarChartOutlined className="text-2xl" />,
    title: 'Báo Cáo Cho Phụ Huynh',
    description:
      'Phụ huynh xem con học được bao nhiêu từ, phát âm thế nào, điểm kiểm tra ra sao. Rõ ràng, dễ hiểu',
    color: 'from-amber-500 to-amber-600',
  },
  {
    icon: <CreditCardOutlined className="text-2xl" />,
    title: 'Thanh Toán Linh Hoạt',
    description:
      'Nhiều gói dịch vụ phù hợp với trung tâm nhỏ đến trường lớn. Thanh toán online dễ dàng',
    color: 'from-indigo-500 to-purple-600',
  },
  {
    icon: <LockOutlined className="text-2xl" />,
    title: 'An Toàn Cho Trẻ Em',
    description:
      'Bảo vệ thông tin các em tuyệt đối. Chỉ giáo viên và phụ huynh mới xem được kết quả học tập',
    color: 'from-slate-600 to-gray-700',
  },
];

export const FeaturesSection = () => {
  return (
    <section className="py-40 px-12 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <Tag icon={<CheckCircleOutlined />} color="blue" className="mb-4">
            Tính Năng Đầy Đủ
          </Tag>
          <Title level={2} className="text-4xl font-bold mb-4">
            Mọi thứ bạn cần để dạy tiếng Anh cho trẻ em
          </Title>
          <Paragraph className="text-lg text-gray-600 max-w-2xl mx-auto">
            Từ quiz từ vựng vui nhộn đến huy hiệu thưởng động lực, từ phát âm chuẩn đến báo cáo phụ
            huynh. Tất cả để giúp các em yêu thích tiếng Anh hơn.
          </Paragraph>
        </div>

        <Row gutter={[24, 24]}>
          {features.map((feature, index) => (
            <Col xs={24} sm={12} lg={8} key={index}>
              <Card
                className="h-full border-0 shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group cursor-pointer"
                hoverable
              >
                <div
                  className={`inline-flex items-center justify-center w-16 h-16 rounded-lg bg-gradient-to-br ${feature.color} text-white group-hover:scale-110 transition-transform mb-6`}
                >
                  {feature.icon}
                </div>
                <Title level={4} className="mb-3">
                  {feature.title}
                </Title>
                <Paragraph className="text-gray-600 mb-0">{feature.description}</Paragraph>
              </Card>
            </Col>
          ))}
        </Row>
      </div>
    </section>
  );
};
