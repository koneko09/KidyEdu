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
    <Layout className="h-screen flex flex-col overflow-hidden" style={{ background: 'linear-gradient(180deg, #fefce8 0%, #fef9c3 100%)' }}>
      {contextHolder}
      <AppScrollTop />
      {/* Header */}
      <Header
        containerClassName="!bg-white !border-b-2 !border-amber-200/60 !shadow-sm"
        onMenuClick={handleSidebarToggle}
      />

      {/* Main Layout */}
      <Layout className="flex-1 overflow-hidden px-4 md:px-0" style={{ background: 'linear-gradient(90deg, #fefce8 0%, #fef9c3 100%)' }}>
        {/* Sidebar - Desktop only */}
        {!isMobile && (
          <Sidebar
            menuThemeCustom={menuTheme}
            containerSideClassName="!border-r-2 !border-amber-200/40"
            collapsed={collapsed}
            isDrawer={false}
            containerMenuClassName="!bg-amber-50/80"
          />
        )}

        {/* Sidebar - Mobile Drawer */}
        {isMobile && (
          <Sidebar
            menuThemeCustom={menuTheme}
            containerDrawerClassName="!bg-amber-50"
            collapsed={collapsed}
            isDrawer={true}
            onDrawerClose={() => setCollapsed(true)}
            containerMenuClassName="!bg-amber-50"
          />
        )}

        {/* Content */}
        <div className="flex-1 overflow-y-auto md:rounded-tl-3xl md:shadow-inner" style={{ background: 'linear-gradient(180deg, #fffbeb 0%, #fefce8 100%)' }}>
          <MainContent contentClassName="">
            <Outlet />
          </MainContent>
        </div>
      </Layout>
    </Layout>
  );
};

export default UserLayout;
