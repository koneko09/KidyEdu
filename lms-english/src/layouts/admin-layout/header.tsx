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

interface HeaderProps {
  onMenuClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  const { getCurrentUser } = useAuthStore();
  const user = getCurrentUser();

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
    <div className="sticky top-0 z-[1] w-full flex items-center px-4 py-2 bg-white h-16 flex items-center justify-between  border-b !border-gray-200">
      {/* Left section */}
      <div className="flex items-center gap-4">
        <Button
          type="text"
          icon={<MenuOutlined />}
          onClick={onMenuClick}
          className="md:hidden text-base"
        />
        <div className="text-lg font-bold text-gray-900 hidden md:block">LMS English</div>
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
              <Avatar icon={<UserOutlined />} style={{ backgroundColor: '#1890ff' }} size="small" />
              <div className="hidden sm:block">
                <div className="text-sm font-medium text-gray-900">{user?.username || 'Admin'}</div>
              </div>
            </Space>
          </Dropdown>
        </Space>
      )}
      {/* Right section */}
    </div>
  );
};
