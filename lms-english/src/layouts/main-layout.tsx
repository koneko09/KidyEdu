import React, { useState } from "react";
import { Layout, Menu, Drawer, Button } from "antd";
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  DashboardOutlined,
  BookOutlined,
  UserOutlined,
  SettingOutlined,
  LogoutOutlined,
} from "@ant-design/icons";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { useAuthStore } from "@/lib/store/auth-store";
import "./main-layout.css";

const { Header, Sider, Content, Footer } = Layout;

interface MenuItem {
  key: string;
  icon: React.ReactNode;
  label: string;
  path: string;
}

export const MainLayout: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useAuthStore();
  const isMobile = window.innerWidth < 768;

  const menuItems: MenuItem[] = [
    {
      key: "dashboard",
      icon: <DashboardOutlined />,
      label: "Dashboard",
      path: "/dashboard",
    },
    {
      key: "courses",
      icon: <BookOutlined />,
      label: "Khóa học",
      path: "/courses",
    },
    {
      key: "students",
      icon: <UserOutlined />,
      label: "Học viên",
      path: "/students",
    },
    {
      key: "settings",
      icon: <SettingOutlined />,
      label: "Cài đặt",
      path: "/settings",
    },
  ];

  const handleMenuClick = (path: string) => {
    navigate(path);
    if (isMobile) {
      setMobileOpen(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const selectedKey =
    menuItems.find((item) => location.pathname.includes(item.path))?.key ||
    "dashboard";

  const siderContent = (
    <Menu
      theme="dark"
      mode="inline"
      selectedKeys={[selectedKey]}
      items={menuItems.map((item) => ({
        key: item.key,
        icon: item.icon,
        label: item.label,
        onClick: () => handleMenuClick(item.path),
      }))}
    />
  );

  return (
    <Layout className="min-h-screen">
      {/* Desktop Sidebar */}
      {!isMobile && (
        <Sider
          trigger={null}
          collapsible
          collapsed={collapsed}
          width={200}
          className="bg-[#001529]"
        >
          <div className="p-4 text-white text-lg font-bold">
            {!collapsed && "LMS English"}
          </div>
          {siderContent}
        </Sider>
      )}

      <Layout>
        <Header className="bg-white px-4 flex justify-between items-center shadow-md">
          <div className="flex gap-4 items-center">
            {!isMobile && (
              <Button
                type="text"
                icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                onClick={() => setCollapsed(!collapsed)}
                className="text-lg"
              />
            )}
            {isMobile && (
              <Button
                type="text"
                icon={<MenuUnfoldOutlined />}
                onClick={() => setMobileOpen(true)}
                className="text-lg"
              />
            )}
            <div className="text-lg font-bold text-[#001529]">LMS English</div>
          </div>
          <div className="flex gap-4 items-center">
            <span>Xin chào, Người dùng</span>
            <Button
              type="text"
              icon={<LogoutOutlined />}
              danger
              onClick={handleLogout}
            >
              Đăng xuất
            </Button>
          </div>
        </Header>

        {/* Mobile Drawer */}
        {isMobile && (
          <Drawer
            title="Menu"
            placement="left"
            onClose={() => setMobileOpen(false)}
            open={mobileOpen}
            bodyStyle={{ padding: 0 }}
          >
            {siderContent}
          </Drawer>
        )}

        <Content className="px-6 py-6 bg-gray-50 min-h-screen">
          <div className="max-w-7xl mx-auto w-full">
            <Outlet />
          </div>
        </Content>

        <Footer className="text-center bg-gray-100">
          LMS English ©2025. All rights reserved.
        </Footer>
      </Layout>
    </Layout>
  );
};
