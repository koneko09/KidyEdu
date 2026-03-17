import { Button, Dropdown, Avatar, Space, Badge } from 'antd';
import type { MenuItemType } from 'antd/es/menu/interface';
import {
  MenuOutlined,
  BellOutlined,
  LogoutOutlined,
  UserOutlined,
  SettingOutlined,
} from '@ant-design/icons';
import { useAuthStore } from '@/lib/store/auth';
import { buildLogoutAddress, createLogoutParams } from '@/lib/utils/auth';
import classNames from 'classnames';
import { use, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getMinioUrl } from '@/lib/utils/minio';

interface HeaderProps {
  onMenuClick: () => void;
  title?: string;
  containerClassName?: string;
  headerAdmin?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  onMenuClick,
  title = 'Kidy Edu',
  containerClassName,
  headerAdmin = false,
}) => {
  const user = useAuthStore((state) => state.currentUser);
  const getCurrentUser = useAuthStore((state) => state.getCurrentUser);
  const navigate = useNavigate();

  useEffect(() => {
    void getCurrentUser();
  }, [getCurrentUser]);

  const handleLogout = () => {
    const logoutParams = createLogoutParams();
    const logoutUrl = buildLogoutAddress(logoutParams);

    window.location.href = logoutUrl;
  };

  const userMenuItems: (MenuItemType | { type: 'divider' })[] = [
    {
      key: 'profile',
      icon: <UserOutlined className="text-sm" />,
      label: 'Hồ sơ của tôi',
      onClick: () => {
        navigate(`${headerAdmin ? '/admin/profile' : '/user/profile'}`);
      },
    },
    {
      key: 'settings',
      icon: <SettingOutlined className="text-sm" />,
      label: 'Cài đặt',
    },
    {
      type: 'divider',
    },
    {
      key: 'logout',
      icon: <LogoutOutlined className="text-sm text-red-500" />,
      label: 'Đăng xuất',
      danger: true,
      onClick: handleLogout,
    },
  ];

  return (
    <div
      className={classNames(
        'sticky top-0 z-[1] w-full flex items-center px-4 py-2 bg-white h-16 flex items-center justify-between  border-b !border-gray-200 ',
        containerClassName
      )}
    >
      {/* Left section */}
      <div className="flex items-center gap-4">
        <Button
          type="text"
          icon={<MenuOutlined />}
          onClick={onMenuClick}
          className="md:hidden text-base"
        />
        <div className="text-lg font-bold text-gray-900 hidden md:block">{title}</div>
      </div>
      {user && (
        <Space size="large" className="flex items-center">
          {/* Notifications */}
          <Badge count={3} color="#ff4d4f">
            <Button
              type="text"
              icon={<BellOutlined />}
              className="text-lg text-gray-700 hover:text-blue-500"
            />
          </Badge>

          {/* User Profile Dropdown */}
          <Dropdown menu={{ items: userMenuItems }} trigger={['click']}>
            <Space className="cursor-pointer hover:opacity-80 transition-opacity p-2 rounded-md rounded hover:bg-gray-50">
              <Avatar
                src={getMinioUrl(user?.avatar)}
                icon={user?.avatar ? undefined : <UserOutlined />}
                style={{ backgroundColor: '#1890ff' }}
                size="default"
              />
              <div className="hidden sm:block">
                <div className="text-sm font-medium max-w-[116px] text-gray-900 truncate">
                  {[user?.firstName, user?.lastName].filter(Boolean).join(' ') || 'Admin'}
                </div>
              </div>
            </Space>
          </Dropdown>
        </Space>
      )}
      {/* Right section */}
    </div>
  );
};
