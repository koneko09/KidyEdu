import { Typography, Row, Col, Card, Button, Statistic, Tag, Timeline } from 'antd';
import type { FC } from 'react';
import { Link } from 'react-router-dom';
import { GuestLayout } from '@/layouts/guest-layout';

const { Title, Paragraph } = Typography;

export const AboutPage: FC = () => {
  return (
    <GuestLayout contentClassName="px-6 md:px-12 py-16 bg-gradient-to-b from-blue-50/60 to-white">
      <div className="max-w-6xl mx-auto">
        <Tag color="blue" className="mb-4">
          Nền tảng toàn diện cho lớp tiếng Anh tiểu học
        </Tag>
        <Title level={1} className="mb-4">
          Về ClassHub
        </Title>
        <Paragraph className="text-gray-600 text-lg max-w-4xl">
          ClassHub được xây dựng để giải quyết cùng lúc 3 bài toán: giáo viên cần quản lý lớp nhanh,
          học sinh cần trải nghiệm học tập hứng thú, phụ huynh cần theo dõi tiến độ minh bạch. Chúng
          tôi tập trung vào sự đơn giản khi triển khai và hiệu quả chuyển đổi trong học tập hằng
          ngày.
        </Paragraph>

        <Row gutter={[16, 16]} className="mt-8">
          <Col xs={12} md={6}>
            <Card>
              <Statistic title="Lớp đang vận hành" value={1280} />
            </Card>
          </Col>
          <Col xs={12} md={6}>
            <Card>
              <Statistic title="Học sinh" value={40250} />
            </Card>
          </Col>
          <Col xs={12} md={6}>
            <Card>
              <Statistic title="Giáo viên" value={3600} />
            </Card>
          </Col>
          <Col xs={12} md={6}>
            <Card>
              <Statistic title="Độ hài lòng" value={98} suffix="%" />
            </Card>
          </Col>
        </Row>

        <Row gutter={[24, 24]} className="mt-10">
          <Col xs={24} md={8}>
            <Card title="Sứ mệnh" className="h-full shadow-sm">
              Giúp giáo viên triển khai lớp tiếng Anh bài bản chỉ trong vài phút, giảm thao tác thủ
              công để tăng thời gian tập trung vào chất lượng giảng dạy.
            </Card>
          </Col>
          <Col xs={24} md={8}>
            <Card title="Tầm nhìn" className="h-full shadow-sm">
              Trở thành hạ tầng số phổ biến cho dạy tiếng Anh tiểu học tại Việt Nam, nơi mọi trung
              tâm có thể vận hành linh hoạt và mở rộng bền vững.
            </Card>
          </Col>
          <Col xs={24} md={8}>
            <Card title="Giá trị" className="h-full shadow-sm">
              Lấy trải nghiệm người học làm trung tâm, bảo vệ dữ liệu nghiêm ngặt và ưu tiên tính
              thực tiễn để ứng dụng được ngay trong lớp học thực tế.
            </Card>
          </Col>
        </Row>

        <Row gutter={[24, 24]} className="mt-10">
          <Col xs={24} lg={14}>
            <Card title="Vì sao ClassHub phù hợp với trung tâm tiếng Anh?" className="h-full">
              <div className="space-y-3 text-gray-700">
                <Paragraph className="mb-0">
                  Tập trung vào hành trình vận hành xuyên suốt: thu hút học viên, quản lý lớp, theo
                  dõi tiến độ, chăm sóc phụ huynh và gia tăng tỷ lệ tái đăng ký.
                </Paragraph>
                <Paragraph className="mb-0">
                  Hệ thống thiết kế theo hướng no-code, giáo viên dễ làm chủ mà không cần đội ngũ kỹ
                  thuật riêng.
                </Paragraph>
                <Paragraph className="mb-0">
                  Dữ liệu lớp học tập trung giúp ban quản lý nhìn rõ hiệu suất theo giáo viên, theo
                  lớp và theo từng giai đoạn học tập.
                </Paragraph>
              </div>
            </Card>
          </Col>
          <Col xs={24} lg={10}>
            <Card title="Lộ trình triển khai" className="h-full">
              <Timeline
                items={[
                  {
                    color: 'blue',
                    children: 'Tuần 1: Cấu hình lớp học, giáo trình và phân quyền.',
                  },
                  {
                    color: 'blue',
                    children: 'Tuần 2: Chuẩn hóa bài tập, quiz từ vựng và quy trình chấm điểm.',
                  },
                  {
                    color: 'blue',
                    children: 'Tuần 3: Kết nối phụ huynh, bật báo cáo và thông báo tự động.',
                  },
                  {
                    color: 'green',
                    children: 'Tuần 4+: Tối ưu dữ liệu để tăng tỷ lệ hoàn thành khóa học.',
                  },
                ]}
              />
            </Card>
          </Col>
        </Row>

        <div className="mt-12 p-8 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <Title level={3} className="!text-white mb-2">
            Sẵn sàng nâng cấp trải nghiệm lớp học tiếng Anh?
          </Title>
          <Paragraph className="!text-blue-100 mb-6">
            Bắt đầu miễn phí, triển khai nhanh, mở rộng linh hoạt cho giáo viên cá nhân hoặc trung
            tâm nhiều cơ sở.
          </Paragraph>
          <div className="flex gap-3 flex-wrap">
            <Link to="/login">
              <Button
                type="primary"
                size="large"
                className="!bg-white !text-blue-700 !border-white"
              >
                Bắt đầu miễn phí
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="large">Nhận tư vấn triển khai</Button>
            </Link>
          </div>
        </div>
      </div>
    </GuestLayout>
  );
};
