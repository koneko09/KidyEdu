import React, { useState, useEffect } from 'react';
import { Layout, notification } from 'antd';
import { Header } from '../partials/header';
import { Sidebar } from '../partials/sidebar';
import { MainContent } from '../partials/content';
import { AppFooter } from '../partials/footer';
import { Outlet } from 'react-router-dom';
import { notificationService } from '../../api/service/notification';
import { AppScrollTop } from '@/components';

const AdminLayout: React.FC = () => {
  const [api, contextHolder] = notification.useNotification();
  const [collapsed, setCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Initialize notification service
  useEffect(() => {
    notificationService.setNotificationApi(api);
  }, [api]);

  // Detect screen size changes
  useEffect(() => {
    const handleResize = () => {
      // md breakpoint in Tailwind = 768px
      setIsMobile(window.innerWidth < 768);

      // Collapse sidebar on mobile
      if (window.innerWidth < 768) {
        setCollapsed(true);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleSidebarToggle = () => {
    setCollapsed(!collapsed);
  };

  return (
    <Layout className="min-h-screen bg-gray-50 flex flex-col">
      {contextHolder}
      <AppScrollTop />
      {/* Header */}
      <Header onMenuClick={handleSidebarToggle} />

      {/* Main Layout */}
      <Layout className="flex-1">
        {/* Sidebar - Desktop only */}
        {!isMobile && <Sidebar collapsed={collapsed} isDrawer={false} />}

        {/* Sidebar - Mobile Drawer */}
        {isMobile && (
          <Sidebar collapsed={collapsed} isDrawer={true} onDrawerClose={() => setCollapsed(true)} />
        )}

        {/* Content */}
        <Layout className="flex flex-col min-h-[calc(100vh-64px)]">
          <MainContent contentClassName="p-6 flex-1 overflow-y-auto">
            <Outlet />
          </MainContent>
          <AppFooter />
        </Layout>
      </Layout>
    </Layout>
  );
};

export default AdminLayout;
