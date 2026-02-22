import {
  Typography,
  Row,
  Col,
  Card,
  Button,
  Space,
  Form,
  Input,
  Select,
  Tag,
  Timeline,
} from 'antd';
import type { FC } from 'react';
import { Link } from 'react-router-dom';
import { GuestLayout } from '@/layouts/guest-layout';

const { Title, Paragraph, Text } = Typography;

export const ContactPage: FC = () => {
  return (
    <GuestLayout contentClassName="px-6 md:px-12 py-16 bg-gradient-to-b from-indigo-50/40 to-white">
      <div className="max-w-6xl mx-auto">
        <Tag color="purple" className="mb-4">
          Tư vấn triển khai theo mô hình lớp học của bạn
        </Tag>
        <Title level={1}>Liên hệ tư vấn</Title>
        <Paragraph className="text-gray-600 text-lg max-w-3xl">
          Đội ngũ ClassHub hỗ trợ từ tư vấn gói dịch vụ, chuẩn hóa quy trình vận hành lớp học đến
          onboarding giáo viên. Bạn để lại nhu cầu, chúng tôi phản hồi sớm nhất.
        </Paragraph>

        <Row gutter={[24, 24]} className="mt-6">
          <Col xs={24} lg={14}>
            <Card title="Đăng ký nhận tư vấn" className="shadow-sm">
              <Form layout="vertical">
                <Row gutter={12}>
                  <Col span={12}>
                    <Form.Item label="Họ và tên" required>
                      <Input placeholder="Nguyễn Văn A" />
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item label="Số điện thoại" required>
                      <Input placeholder="09xx xxx xxx" />
                    </Form.Item>
                  </Col>
                </Row>
                <Form.Item label="Email" required>
                  <Input placeholder="you@example.com" />
                </Form.Item>
                <Row gutter={12}>
                  <Col span={12}>
                    <Form.Item label="Loại hình" required>
                      <Select
                        placeholder="Chọn loại hình"
                        options={[
                          { label: 'Giáo viên cá nhân', value: 'teacher' },
                          { label: 'Trung tâm tiếng Anh', value: 'center' },
                          { label: 'Trường học', value: 'school' },
                        ]}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item label="Số học sinh dự kiến">
                      <Select
                        placeholder="Chọn quy mô"
                        options={[
                          { label: 'Dưới 100 học sinh', value: '100' },
                          { label: '100 - 500 học sinh', value: '500' },
                          { label: 'Trên 500 học sinh', value: '501+' },
                        ]}
                      />
                    </Form.Item>
                  </Col>
                </Row>
                <Form.Item label="Nhu cầu triển khai">
                  <Input.TextArea rows={4} placeholder="Mô tả ngắn nhu cầu của bạn..." />
                </Form.Item>
                <Button type="primary" size="large">
                  Gửi yêu cầu tư vấn
                </Button>
              </Form>
            </Card>
          </Col>
          <Col xs={24} lg={10}>
            <Space direction="vertical" size={16} className="w-full">
              <Card title="Kênh hỗ trợ nhanh" className="shadow-sm">
                <Space direction="vertical" className="w-full">
                  <Text>Email: support@classhub.vn</Text>
                  <Text>Hotline: 1900 xxxx (8h00 - 20h00)</Text>
                  <Text>Zalo OA: ClassHub Vietnam</Text>
                </Space>
              </Card>
              <Card title="Thời gian phản hồi" className="shadow-sm">
                <Timeline
                  items={[
                    { color: 'green', children: 'Trong giờ làm việc: phản hồi trong 30-60 phút.' },
                    { color: 'blue', children: 'Ngoài giờ: phản hồi trong vòng 12 giờ.' },
                    { color: 'blue', children: 'Yêu cầu triển khai lớn: hẹn lịch tư vấn riêng.' },
                  ]}
                />
              </Card>
            </Space>
          </Col>
        </Row>

        <Row gutter={[24, 24]} className="mt-6">
          <Col xs={24} md={8}>
            <Card title="Email hỗ trợ" className="h-full">
              <Text>support@classhub.vn</Text>
            </Card>
          </Col>
          <Col xs={24} md={8}>
            <Card title="Hotline" className="h-full">
              <Text>1900 xxxx (8h00 - 20h00)</Text>
            </Card>
          </Col>
          <Col xs={24} md={8}>
            <Card title="Địa chỉ" className="h-full">
              <Text>Hà Nội, Việt Nam</Text>
            </Card>
          </Col>
        </Row>

        <div className="mt-10 p-8 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-600 text-white">
          <Title level={3} className="!text-white mb-2">
            Muốn trải nghiệm ClassHub trước khi quyết định?
          </Title>
          <Paragraph className="!text-blue-100 mb-6">
            Bạn có thể bắt đầu bằng gói miễn phí, sau đó nâng cấp linh hoạt khi quy mô lớp học tăng.
          </Paragraph>
          <Space>
            <Link to="/login">
              <Button
                type="primary"
                size="large"
                className="!bg-white !text-blue-700 !border-white"
              >
                Dùng thử miễn phí
              </Button>
            </Link>
            <Link to="/pricing">
              <Button size="large">Xem bảng giá chi tiết</Button>
            </Link>
          </Space>
        </div>
      </div>
    </GuestLayout>
  );
};
