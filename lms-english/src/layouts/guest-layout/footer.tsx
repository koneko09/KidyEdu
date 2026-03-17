import { Row, Col, Typography, Space, Divider, Layout } from 'antd';
import { RocketOutlined, LockOutlined, CheckCircleOutlined } from '@ant-design/icons';

const { Footer } = Layout;
const { Title, Paragraph, Text } = Typography;

export const FooterSection = () => {
  return (
    <Footer className="bg-gray-900 text-gray-300 py-16 px-12">
      <div className="max-w-6xl mx-auto">
        <Row gutter={[48, 48]} className="mb-12">
          <Col xs={24} md={6}>
            <div className="flex items-center gap-2 mb-4">
              <RocketOutlined className="text-2xl text-blue-400" />
              <span className="text-lg font-bold text-white">KidyEdu</span>
            </div>
            <Paragraph className="text-gray-400 text-sm mb-4">
              Hệ thống quản lý lớp học tiếng Anh tiểu học. Quiz vui như game, huy hiệu động lực, phụ
              huynh xem được tiến độ.
            </Paragraph>

            <div className="flex gap-2 mb-4">
              <div className="bg-gray-800 px-3 py-2 rounded text-xs flex items-center gap-1">
                <LockOutlined className="text-green-400" />
                <span>Bảo mật SSL</span>
              </div>
              <div className="bg-gray-800 px-3 py-2 rounded text-xs flex items-center gap-1">
                <CheckCircleOutlined className="text-blue-400" />
                <span>An toàn</span>
              </div>
            </div>

            <Space orientation="vertical" size="small" className="text-gray-400 text-sm">
              <Text className="text-gray-400">📧 support@kidyedu.vn</Text>
              <Text className="text-gray-400">📞 1900 xxxx (8h - 20h)</Text>
              <Text className="text-gray-400">📍 Hà Nội, Việt Nam</Text>
            </Space>
          </Col>
          <Col xs={24} md={6}>
            <Title level={5} className="text-white mb-4">
              Tài Nguyên
            </Title>
            <Space orientation="vertical" className="w-full">
              <Text className="text-gray-400 block hover:text-white cursor-pointer transition">
                Hướng dẫn sử dụng
              </Text>
              <Text className="text-gray-400 block hover:text-white cursor-pointer transition">
                Video hướng dẫn
              </Text>
              <Text className="text-gray-400 block hover:text-white cursor-pointer transition">
                Câu hỏi thường gặp
              </Text>
              <Text className="text-gray-400 block hover:text-white cursor-pointer transition">
                Blog
              </Text>
            </Space>
          </Col>
          <Col xs={24} md={6}>
            <Title level={5} className="text-white mb-4">
              Về Chúng Tôi
            </Title>
            <Space orientation="vertical" className="w-full">
              <Text className="text-gray-400 block hover:text-white cursor-pointer transition">
                Giới thiệu
              </Text>
              <Text className="text-gray-400 block hover:text-white cursor-pointer transition">
                Liên hệ
              </Text>
              <Text className="text-gray-400 block hover:text-white cursor-pointer transition">
                Tuyển dụng
              </Text>
              <Text className="text-gray-400 block hover:text-white cursor-pointer transition">
                Đối tác
              </Text>
            </Space>
          </Col>
          <Col xs={24} md={6}>
            <Title level={5} className="text-white mb-4">
              Pháp Lý
            </Title>
            <Space orientation="vertical" className="w-full">
              <Text className="text-gray-400 block hover:text-white cursor-pointer transition">
                Điều khoản sử dụng
              </Text>
              <Text className="text-gray-400 block hover:text-white cursor-pointer transition">
                Chính sách bảo mật
              </Text>
              <Text className="text-gray-400 block hover:text-white cursor-pointer transition">
                Chính sách hoàn tiền
              </Text>
            </Space>
          </Col>
        </Row>

        <div className="mb-8 pb-8 border-b border-gray-800">
          <Paragraph className="text-center text-gray-500 text-sm mb-4">
            Công nghệ sử dụng
          </Paragraph>
          <div className="flex justify-center items-center gap-8 flex-wrap">
            {['⚛️ ReactJS', '🔷 .NET Core', '📚 Moodle', '⚡ Realtime'].map((tech, i) => (
              <div key={i} className="text-gray-600 hover:text-gray-400 transition cursor-pointer">
                {tech}
              </div>
            ))}
          </div>
        </div>

        <Divider className="bg-gray-700" />

        <div className="flex justify-between items-center flex-wrap gap-4">
          <Text className="text-gray-500 text-sm">KidyEdu ©2026. Tất cả quyền được bảo lưu.</Text>
          <Space className="text-gray-400">
            <Text className="cursor-pointer hover:text-white transition">Facebook</Text>
            <Text className="cursor-pointer hover:text-white transition">Twitter</Text>
            <Text className="cursor-pointer hover:text-white transition">LinkedIn</Text>
          </Space>
        </div>
      </div>
    </Footer>
  );
};
