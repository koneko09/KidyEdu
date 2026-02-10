import { Button, Card, Row, Col, Typography, Space, Layout, Menu } from "antd";
import { LoginOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import type { FC } from "react";

const { Header, Content, Footer } = Layout;
const { Title, Paragraph, Text } = Typography;

export const LandingPage: FC = () => {
  const navigate = useNavigate();

  return (
    <Layout>
      {/* Header/Navigation */}
      <Header className="flex justify-between items-center bg-white shadow-md px-12">
        <div className="text-2xl font-bold text-blue-500">🎓 LMS English</div>
        <Menu
          mode="horizontal"
          defaultSelectedKeys={["home"]}
          items={[
            { key: "home", label: "Trang chủ" },
            { key: "features", label: "Tính năng" },
            { key: "pricing", label: "Giá" },
            { key: "contact", label: "Liên hệ" },
          ]}
        />
        <Button
          type="primary"
          onClick={() => navigate("/login")}
          icon={<LoginOutlined />}
        >
          Đăng nhập
        </Button>
      </Header>

      <Content>
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-indigo-500 via-purple-600 to-purple-700 py-20 px-12 text-white text-center">
          <Title level={1} className="text-white mb-6">
            Nền tảng Quản Lý Lớp Học Trực Tuyến
          </Title>
          <Paragraph className="text-lg mb-8">
            Giải pháp toàn diện cho quản lý khóa học tiếng Anh, học viên và đánh
            giá hiệu suất
          </Paragraph>
          <Space size="large">
            <Button
              size="large"
              type="primary"
              onClick={() => navigate("/login")}
              icon={<LoginOutlined />}
              className="text-base h-12 px-8"
            >
              Bắt đầu ngay
            </Button>
            <Button
              size="large"
              className="text-base h-12 px-8 bg-white text-indigo-400"
            >
              Tìm hiểu thêm
            </Button>
          </Space>
        </div>

        {/* Features Section */}
        <div className="py-20 px-12 bg-gray-100">
          <Title level={2} className="text-center mb-16">
            Tính Năng Chính
          </Title>
          <Row gutter={[32, 32]}>
            <Col xs={24} md={8}>
              <Card className="h-full border-t-4 border-t-blue-500 shadow-lg">
                <div className="text-3xl mb-4">📚</div>
                <Title level={4}>Quản Lý Khóa Học</Title>
                <Paragraph>
                  Tạo, chỉnh sửa và quản lý các khóa học tiếng Anh với các mức
                  độ khác nhau từ A1 đến C2
                </Paragraph>
              </Card>
            </Col>
            <Col xs={24} md={8}>
              <Card className="h-full border-t-4 border-t-green-500 shadow-lg">
                <div className="text-3xl mb-4">👥</div>
                <Title level={4}>Quản Lý Học Viên</Title>
                <Paragraph>
                  Theo dõi đăng ký, tiến độ học và kết quả của từng học viên một
                  cách chi tiết
                </Paragraph>
              </Card>
            </Col>
            <Col xs={24} md={8}>
              <Card className="h-full border-t-4 border-t-yellow-400 shadow-lg">
                <div className="text-3xl mb-4">📊</div>
                <Title level={4}>Báo Cáo & Thống Kê</Title>
                <Paragraph>
                  Xem báo cáo chi tiết về hiệu suất lớp học, các xu hướng và
                  thống kê theo thời gian
                </Paragraph>
              </Card>
            </Col>
          </Row>

          <Row gutter={[32, 32]} className="mt-8">
            <Col xs={24} md={8}>
              <Card className="h-full border-t-4 border-t-pink-500 shadow-lg">
                <div className="text-3xl mb-4">📝</div>
                <Title level={4}>Bài Tập & Kiểm Tra</Title>
                <Paragraph>
                  Tạo và quản lý bài tập, bài kiểm tra với tính năng chấm điểm
                  tự động
                </Paragraph>
              </Card>
            </Col>
            <Col xs={24} md={8}>
              <Card className="h-full border-t-4 border-t-blue-500 shadow-lg">
                <div className="text-3xl mb-4">🔔</div>
                <Title level={4}>Thông Báo Tự Động</Title>
                <Paragraph>
                  Gửi thông báo cho học viên về bài tập, lịch học và kết quả tự
                  động
                </Paragraph>
              </Card>
            </Col>
            <Col xs={24} md={8}>
              <Card className="h-full border-t-4 border-t-green-500 shadow-lg">
                <div className="text-3xl mb-4">🔐</div>
                <Title level={4}>An Toàn & Bảo Mật</Title>
                <Paragraph>
                  Bảo vệ dữ liệu với xác thực hai yếu tố và mã hóa đầu cuối
                </Paragraph>
              </Card>
            </Col>
          </Row>
        </div>

        {/* How it works */}
        <div className="py-20 px-12">
          <Title level={2} className="text-center mb-16">
            Cách Hoạt Động
          </Title>
          <Row gutter={[32, 32]}>
            <Col xs={24} md={6}>
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-blue-500 text-white flex items-center justify-center text-2xl mx-auto mb-4 font-bold">
                  1
                </div>
                <Title level={4}>Đăng Ký</Title>
                <Paragraph>Tạo tài khoản admin hoặc giáo viên</Paragraph>
              </div>
            </Col>
            <Col xs={24} md={6}>
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-green-500 text-white flex items-center justify-center text-2xl mx-auto mb-4 font-bold">
                  2
                </div>
                <Title level={4}>Tạo Khóa Học</Title>
                <Paragraph>
                  Thiết lập khóa học với chương trình chi tiết
                </Paragraph>
              </div>
            </Col>
            <Col xs={24} md={6}>
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-yellow-400 text-white flex items-center justify-center text-2xl mx-auto mb-4 font-bold">
                  3
                </div>
                <Title level={4}>Thêm Học Viên</Title>
                <Paragraph>Mời học viên tham gia khóa học</Paragraph>
              </div>
            </Col>
            <Col xs={24} md={6}>
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-pink-500 text-white flex items-center justify-center text-2xl mx-auto mb-4 font-bold">
                  4
                </div>
                <Title level={4}>Theo Dõi Tiến Độ</Title>
                <Paragraph>
                  Xem kết quả và báo cáo trong thời gian thực
                </Paragraph>
              </div>
            </Col>
          </Row>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-br from-indigo-500 via-purple-600 to-purple-700 py-20 px-12 text-white text-center">
          <Title level={2} className="text-white mb-6">
            Sẵn Sàng Bắt Đầu?
          </Title>
          <Paragraph className="text-base mb-8">
            Tham gia hàng nghìn tổ chức đang sử dụng LMS English để quản lý khóa
            học của họ
          </Paragraph>
          <Button
            size="large"
            onClick={() => navigate("/login")}
            icon={<LoginOutlined />}
            className="text-base h-12 px-8 bg-white text-indigo-400"
          >
            Đăng Nhập Ngay
          </Button>
        </div>
      </Content>

      {/* Footer */}
      <Footer className="bg-[#001529] text-white text-center py-10 px-12">
        <Row gutter={[32, 32]} className="mb-8">
          <Col xs={24} md={6}>
            <Title level={4} className="text-white">
              Về chúng tôi
            </Title>
            <Paragraph className="text-gray-300">
              Cung cấp giải pháp quản lý lớp học toàn diện
            </Paragraph>
          </Col>
          <Col xs={24} md={6}>
            <Title level={4} className="text-white">
              Liên kết nhanh
            </Title>
            <Space direction="vertical" className="text-gray-300">
              <Text className="text-gray-300 block cursor-pointer">
                Tính năng
              </Text>
              <Text className="text-gray-300 block cursor-pointer">Giá cả</Text>
              <Text className="text-gray-300 block cursor-pointer">Blog</Text>
            </Space>
          </Col>
          <Col xs={24} md={6}>
            <Title level={4} className="text-white">
              Hỗ trợ
            </Title>
            <Space direction="vertical" className="text-gray-300">
              <Text className="text-gray-300 block cursor-pointer">
                Tài liệu
              </Text>
              <Text className="text-gray-300 block cursor-pointer">Hỗ trợ</Text>
              <Text className="text-gray-300 block cursor-pointer">
                Liên hệ
              </Text>
            </Space>
          </Col>
          <Col xs={24} md={6}>
            <Title level={4} className="text-white">
              Pháp lý
            </Title>
            <Space direction="vertical" className="text-gray-300">
              <Text className="text-gray-300 block cursor-pointer">
                Điều khoản sử dụng
              </Text>
              <Text className="text-gray-300 block cursor-pointer">
                Chính sách bảo mật
              </Text>
            </Space>
          </Col>
        </Row>

        <div className="border-t border-white/10 pt-6">
          <Text className="text-gray-300">
            LMS English ©2025. All rights reserved.
          </Text>
        </div>
      </Footer>
    </Layout>
  );
};
