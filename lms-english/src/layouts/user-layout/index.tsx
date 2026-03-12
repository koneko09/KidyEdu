import React, { useState, useEffect } from 'react';
import { Layout, notification } from 'antd';
import { Header } from '../partials/header';
import { Sidebar } from '../partials/sidebar';
import { Outlet } from 'react-router-dom';
import { notificationService } from '../../api/service/notification';
import { AppScrollTop } from '@/components';
import { MainContent } from '../partials/content';
import { menuTheme } from '@/theme/user-theme';

const UserLayout: React.FC = () => {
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
    <Layout className="h-screen bg-white flex flex-col overflow-hidden">
      {contextHolder}
      <AppScrollTop />
      {/* Header */}
      <Header
        containerClassName="!bg-slate-50 !border-none !shadow-none"
        title="Kidy Edu"
        onMenuClick={handleSidebarToggle}
      />

      {/* Main Layout */}
      <Layout className="flex-1 overflow-hidden !bg-slate-50 px-4 md:px-0">
        {/* Sidebar - Desktop only */}
        {!isMobile && (
          <Sidebar
            menuThemeCustom={menuTheme}
            containerSideClassName="!bg-slate-50 !border-none"
            collapsed={collapsed}
            isDrawer={false}
            containerMenuClassName="!bg-slate-50"
          />
        )}

        {/* Sidebar - Mobile Drawer */}
        {isMobile && (
          <Sidebar
            menuThemeCustom={menuTheme}
            containerDrawerClassName="!bg-slate-50"
            collapsed={collapsed}
            isDrawer={true}
            onDrawerClose={() => setCollapsed(true)}
            containerMenuClassName="!bg-slate-50"
          />
        )}

        {/* Content */}
        <div className="flex-1 overflow-y-auto bg-white md:rounded-tl-4xl">
          <MainContent contentClassName="bg-white ">
            <Outlet />
          </MainContent>
        </div>
      </Layout>
    </Layout>
  );
};

export default UserLayout;
