import { Button, Space, Typography, Row, Col, Card, Statistic, Tag } from 'antd';
import {
  RocketOutlined,
  ArrowRightOutlined,
  CheckCircleOutlined,
  StarOutlined,
  BookOutlined,
  TeamOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

const { Title, Paragraph, Text } = Typography;

export const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-32 px-12">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
        <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <Row gutter={[48, 48]} align="middle">
          <Col xs={24} md={12}>
            <div>
              <Tag icon={<StarOutlined />} color="blue" className="mb-6">
                🎓 Dành Riêng Cho Giáo Viên Tiếng Anh Tiểu Học
              </Tag>
              <Title level={1} className="text-5xl font-bold mb-6 leading-tight text-gray-900">
                Dạy Tiếng Anh
                <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Cho Trẻ Em Vui Hơn, Dễ Hơn
                </span>
              </Title>
              <Paragraph className="text-xl text-gray-600 mb-8 leading-relaxed">
                Hệ thống quản lý lớp học được thiết kế riêng cho giáo viên tiếng Anh tiểu học. Các
                em học vui như chơi game, đạt kết quả tốt hơn.
              </Paragraph>

              <Space size="large" className="mb-8">
                <Button
                  size="large"
                  type="primary"
                  onClick={() => navigate('/register')}
                  className="h-14 px-10 text-lg font-bold bg-gradient-to-r from-blue-600 to-purple-600 border-0 hover:from-blue-700 hover:to-purple-700 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
                  icon={<RocketOutlined />}
                >
                  Dùng Thử Miễn Phí
                </Button>
                <Button
                  size="large"
                  type="default"
                  className="h-14 px-10 text-lg border-2 border-gray-300 hover:border-blue-500 hover:text-blue-600 transition-all"
                >
                  Xem Demo <ArrowRightOutlined />
                </Button>
              </Space>

              <Space orientation="vertical" className="text-sm text-gray-600">
                <Text>
                  <CheckCircleOutlined className="text-green-500 mr-2" /> Không cần thẻ tín dụng
                </Text>
                <Text>
                  <CheckCircleOutlined className="text-green-500 mr-2" /> Thiết lập trong 2 phút
                </Text>
                <Text>
                  <CheckCircleOutlined className="text-green-500 mr-2" /> Có thể dùng ngay trên điện
                  thoại
                </Text>
              </Space>
            </div>
          </Col>
          <Col xs={24} md={12}>
            <div className="relative animate-float">
              {/* Dashboard Preview */}
              <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden border-4 border-gray-200">
                <div className="bg-gray-100 px-4 py-3 flex items-center gap-2 border-b border-gray-300">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <div className="flex-1 mx-4 bg-white rounded px-3 py-1 text-xs text-gray-600">
                    kidyedu.app/dashboard
                  </div>
                </div>

                <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-6">
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <Card className="shadow-md hover:shadow-lg transition-shadow">
                      <Statistic
                        title={<span className="text-gray-600">Lớp Học</span>}
                        value="24"
                        prefix={<BookOutlined className="text-blue-600" />}
                        styles={{
                          content: { color: '#2563eb', fontSize: '24px', fontWeight: 'bold' },
                        }}
                      />
                    </Card>
                    <Card className="shadow-md hover:shadow-lg transition-shadow">
                      <Statistic
                        title={<span className="text-gray-600">Học Sinh</span>}
                        value="1,284"
                        prefix={<TeamOutlined className="text-green-600" />}
                        styles={{
                          content: { color: '#16a34a', fontSize: '24px', fontWeight: 'bold' },
                        }}
                      />
                    </Card>
                  </div>

                  <Card className="shadow-md">
                    <div className="mb-2">
                      <Text strong className="text-gray-700">
                        Tiến độ học tập tuần này
                      </Text>
                    </div>
                    <div className="flex items-end gap-2 h-24">
                      {[65, 78, 82, 90, 85, 92, 98].map((height, i) => (
                        <div
                          key={i}
                          className="flex-1 bg-gradient-to-t from-blue-600 to-purple-600 rounded-t"
                          style={{ height: `${height}%` }}
                        ></div>
                      ))}
                    </div>
                    <div className="flex justify-between mt-2 text-xs text-gray-500">
                      <span>T2</span>
                      <span>T3</span>
                      <span>T4</span>
                      <span>T5</span>
                      <span>T6</span>
                      <span>T7</span>
                      <span>CN</span>
                    </div>
                  </Card>
                </div>
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-4 -right-4 bg-white rounded-xl shadow-xl p-4 border-2 border-blue-200">
                <Statistic
                  title={<span className="text-xs">Độ Hài Lòng</span>}
                  value={98}
                  suffix="%"
                  styles={{
                    content: { color: '#16a34a', fontWeight: 'bold' },
                    title: { color: '#4b5563' },
                  }}
                  prefix={<StarOutlined />}
                />
              </div>
            </div>
          </Col>
        </Row>
      </div>
    </section>
  );
};
