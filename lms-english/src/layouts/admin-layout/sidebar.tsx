import React, { useEffect, useMemo, useState } from 'react';

import { Layout, Menu, Drawer, ConfigProvider } from 'antd';
import type { MenuItemType } from 'antd/es/menu/interface';
import { useLocation, useNavigate } from 'react-router-dom';
import { menuTheme } from '@/theme/admin-theme';
import { authService, notificationService } from '@/api/service';
import { renderAntIcon } from '@/lib/utils/icon';

const { Sider } = Layout;

interface SidebarProps {
  collapsed: boolean;
  isDrawer?: boolean;
  onDrawerClose?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ collapsed, isDrawer = false, onDrawerClose }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const selectedKeys = [location.pathname];
  const handleMenuClick = (e: any) => {
    const key = e.key as string;
    navigate(key);
    if (isDrawer && onDrawerClose) {
      onDrawerClose();
    }
  };

  const [menuItems, setMenuItems] = useState<any>([]);

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const response = await authService.getCurrentUserMenu();
        if (response.data?.isSuccess === false) {
          notificationService.error(response.data?.message || 'Lấy menu thất bại');
          return;
        }
        const data = response.data?.data || [];
        setMenuItems(data);
      } catch (error: any) {
        notificationService.error('Không thể tải danh sách menu', error?.message);
      }
    };

    fetchMenu();
  }, []);

  const renderMenuItems: MenuItemType[] = useMemo(() => {
    return menuItems.map((item: any) => {
      const icon = item.icon ? renderAntIcon(item.icon, 'text-[14px]') : null;

      return {
        key: item.url,
        icon,
        label: item.name,
        children:
          item.children && item.children.length > 0
            ? item.children.map((child: any) => ({
                key: child.url,
                icon: child.icon ? renderAntIcon(child.icon, 'text-[14px]') : null,
                label: child.name,
              }))
            : undefined,
      };
    });
  }, [menuItems]);
  if (isDrawer) {
    return (
      <Drawer
        title="Menu"
        placement="left"
        onClose={onDrawerClose}
        open={!collapsed}
        className="!bg-gray-100 "
        size={300}
      >
        <ConfigProvider theme={menuTheme}>
          <Menu
            mode="inline"
            selectedKeys={selectedKeys}
            items={renderMenuItems}
            className=" !bg-gray-100   !border-none transition-all duration-300"
            onClick={handleMenuClick}
          />
        </ConfigProvider>
      </Drawer>
    );
  }

  return (
    <Sider
      trigger={null}
      collapsible
      collapsed={collapsed}
      width={250}
      className="!bg-gray-100  text-gray-900 overflow-y-auto overflow-x-hidden h-[calc(100vh-64px)] sticky top-0 left-0 border-r !border-gray-200 transition-all duration-300"
    >
      <ConfigProvider theme={menuTheme}>
        <Menu
          mode="inline"
          selectedKeys={selectedKeys}
          items={renderMenuItems}
          className=" !bg-gray-100 px-2 !mx-2 !mt-4 !border-none transition-all duration-300"
          onClick={handleMenuClick}
        />
      </ConfigProvider>
    </Sider>
  );
};
