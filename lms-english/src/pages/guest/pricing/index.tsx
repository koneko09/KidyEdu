import { Typography, Row, Col, Card, Table, Tag, Collapse, Button } from 'antd';
import type { FC } from 'react';
import { Link } from 'react-router-dom';
import { PricingSection, CTASection } from '@/pages/guest/landing/components';
import { GuestLayout } from '@/layouts/guest-layout';

const { Title, Paragraph } = Typography;

const comparisonColumns = [
  { title: 'Tính năng', dataIndex: 'feature', key: 'feature' },
  { title: 'Miễn phí', dataIndex: 'free', key: 'free' },
  { title: 'Chuyên nghiệp', dataIndex: 'pro', key: 'pro' },
  { title: 'Trường học', dataIndex: 'school', key: 'school' },
];

const comparisonData = [
  {
    key: '1',
    feature: 'Số lớp học',
    free: 'Tối đa 3 lớp',
    pro: 'Không giới hạn',
    school: 'Không giới hạn + đa cơ sở',
  },
  {
    key: '2',
    feature: 'Số học sinh',
    free: '50 học sinh',
    pro: '500 học sinh',
    school: 'Theo nhu cầu',
  },
  {
    key: '3',
    feature: 'Báo cáo phụ huynh',
    free: 'Cơ bản',
    pro: 'Chi tiết theo tuần/tháng',
    school: 'Dashboard toàn hệ thống',
  },
  {
    key: '4',
    feature: 'Tích hợp hệ thống',
    free: 'Không',
    pro: 'API cơ bản',
    school: 'API nâng cao + SSO',
  },
];

const pricingFaqs = [
  {
    key: '1',
    label: 'Có thể nâng cấp hoặc hạ cấp gói bất cứ lúc nào không?',
    children: 'Có. Bạn có thể thay đổi gói linh hoạt theo quy mô lớp học theo từng giai đoạn.',
  },
  {
    key: '2',
    label: 'Nếu dừng dịch vụ, dữ liệu có bị mất ngay không?',
    children:
      'Không. Dữ liệu sẽ được lưu tạm trong thời gian nhất định để bạn chủ động khôi phục khi cần.',
  },
  {
    key: '3',
    label: 'Gói Trường học có hỗ trợ onboarding không?',
    children:
      'Có. Đội ngũ triển khai sẽ đồng hành cấu hình ban đầu, đào tạo quản trị viên và giáo viên.',
  },
];

export const GuestPricingPage: FC = () => {
  return (
    <GuestLayout contentClassName="bg-gradient-to-b from-slate-50 to-white">
      <section className="px-6 md:px-12 pt-16 pb-8">
        <div className="max-w-6xl mx-auto text-center">
          <Tag color="blue" className="mb-4">
            Bảng giá minh bạch · Linh hoạt theo quy mô
          </Tag>
          <Title level={1} className="mb-3">
            Chọn gói phù hợp cho lớp học của bạn
          </Title>
          <Paragraph className="text-gray-600 text-lg max-w-3xl mx-auto">
            Từ giáo viên cá nhân đến trung tâm nhiều cơ sở, ClassHub cung cấp lộ trình mở rộng rõ
            ràng để bạn bắt đầu nhanh và tối ưu chi phí vận hành.
          </Paragraph>
        </div>
      </section>

      <PricingSection />

      <section className="px-6 md:px-12 py-16">
        <div className="max-w-6xl mx-auto">
          <Row gutter={[24, 24]}>
            <Col xs={24} lg={16}>
              <Card title="So sánh nhanh các gói" className="shadow-sm">
                <Table
                  columns={comparisonColumns}
                  dataSource={comparisonData}
                  pagination={false}
                  size="middle"
                  scroll={{ x: 720 }}
                />
              </Card>
            </Col>
            <Col xs={24} lg={8}>
              <Card title="Dành cho bạn nếu..." className="h-full shadow-sm">
                <div className="space-y-3 text-gray-700">
                  <Paragraph className="mb-0">
                    <strong>Miễn phí:</strong> muốn thử nhanh trước khi triển khai chính thức.
                  </Paragraph>
                  <Paragraph className="mb-0">
                    <strong>Chuyên nghiệp:</strong> cần vận hành ổn định và theo dõi chất lượng lớp.
                  </Paragraph>
                  <Paragraph className="mb-0">
                    <strong>Trường học:</strong> cần phân quyền sâu, báo cáo tập trung và tích hợp
                    hệ thống nội bộ.
                  </Paragraph>
                </div>
                <div className="mt-6">
                  <Link to="/contact">
                    <Button type="primary" block size="large">
                      Nhận báo giá theo nhu cầu
                    </Button>
                  </Link>
                </div>
              </Card>
            </Col>
          </Row>
        </div>
      </section>

      <section className="px-6 md:px-12 pb-16">
        <div className="max-w-4xl mx-auto">
          <Card title="Câu hỏi thường gặp về bảng giá" className="shadow-sm">
            <Collapse items={pricingFaqs} defaultActiveKey={['1']} />
          </Card>
        </div>
      </section>

      <CTASection />
    </GuestLayout>
  );
};
