import { useState, type FC } from 'react';
import { Layout, Menu, Drawer, Button, Dropdown, Avatar } from 'antd';
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  BookOutlined,
  UserOutlined,
  FileTextOutlined,
  LogoutOutlined,
  BellOutlined,
} from '@ant-design/icons';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '@/lib/store/auth';
import { AppScrollTop } from '@/components';

const { Header, Sider, Content, Footer } = Layout;

interface MenuItem {
  key: string;
  icon: React.ReactNode;
  label: string;
  path: string;
}

export const UserLayout: FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { logout, getCurrentUser } = useAuthStore();
  const user = getCurrentUser();
  const isMobile = window.innerWidth < 768;

  const menuItems: MenuItem[] = [
    {
      key: 'my-courses',
      icon: <BookOutlined />,
      label: 'Khóa học của tôi',
      path: '/user/my-courses',
    },
    {
      key: 'assignments',
      icon: <FileTextOutlined />,
      label: 'Bài tập',
      path: '/user/assignments',
    },
    {
      key: 'grades',
      icon: <FileTextOutlined />,
      label: 'Điểm số',
      path: '/user/grades',
    },
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: 'Hồ sơ',
      path: '/user/profile',
    },
  ];

  const handleMenuClick = (path: string) => {
    navigate(path);
    if (isMobile) {
      setMobileOpen(false);
    }
  };

  const selectedKey =
    menuItems.find((item) => location.pathname.includes(item.path))?.key || 'my-courses';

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
      <AppScrollTop />
      {/* Desktop Sidebar */}
      {!isMobile && (
        <Sider
          trigger={null}
          collapsible
          collapsed={collapsed}
          width={220}
          className="bg-[#1890ff]"
        >
          <div className="p-4 text-white text-base font-bold text-center border-b border-white/10">
            {!collapsed ? '📚 LMS English' : '📚'}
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
          </div>

          <div className="flex gap-4 items-center">
            <Button type="text" icon={<BellOutlined />} />
            <Dropdown
              menu={{
                items: [
                  {
                    key: 'profile',
                    label: 'Hồ sơ của tôi',
                    onClick: () => navigate('/user/profile'),
                  },
                  {
                    key: 'logout',
                    label: 'Đăng xuất',
                    icon: <LogoutOutlined />,
                    onClick: () => {
                      logout();
                      navigate('/login');
                    },
                  },
                ],
              }}
            >
              <div className="flex gap-2 items-center cursor-pointer">
                <Avatar icon={<UserOutlined />} />
                <span>{user?.name || 'User'}</span>
              </div>
            </Dropdown>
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
          LMS English - Hệ thống quản lý lớp học ©2025
        </Footer>
      </Layout>
    </Layout>
  );
};
