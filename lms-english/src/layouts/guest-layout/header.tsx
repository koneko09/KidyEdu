import { Button, Dropdown, Layout, Space } from 'antd';
import { MenuOutlined, RocketOutlined } from '@ant-design/icons';
import { useEffect, useState, type FC } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/lib/store/auth';

const { Header } = Layout;

const navItems = [
  { label: 'Trang chủ', to: '/' },
  { label: 'Tính năng', to: '/#features', sectionId: 'features' },
  { label: 'Quy trình', to: '/#how-it-works', sectionId: 'how-it-works' },
  { label: 'Câu hỏi', to: '/#faq', sectionId: 'faq' },
  { label: 'Giới thiệu', to: '/about' },
  { label: 'Bảng giá', to: '/pricing' },
  { label: 'Liên hệ', to: '/contact' },
];

export const HeaderSection: FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const currentUser = useAuthStore((state) => state.currentUser);
  const getCurrentUser = useAuthStore((state) => state.getCurrentUser);

  useEffect(() => {
    void getCurrentUser();
  }, [getCurrentUser]);

  const dashboardPath = currentUser?.roleId == null ? '/user/dashboard' : '/admin/dashboard';
  const displayName =
    currentUser?.userName ||
    currentUser?.username ||
    [currentUser?.firstName, currentUser?.lastName].filter(Boolean).join(' ') ||
    'bạn';

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;

    const headerOffset = 88;
    const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({ top, behavior: 'smooth' });
    window.history.replaceState(null, '', `/#${sectionId}`);
  };

  const handleNavClick = (item: (typeof navItems)[number], closeMenu = false) => {
    if (closeMenu) {
      setMenuOpen(false);
    }

    if (!item.sectionId) {
      return;
    }

    if (location.pathname === '/') {
      scrollToSection(item.sectionId);
      return;
    }

    navigate(`/#${item.sectionId}`);
  };

  return (
    <>
      <Header
        className="sticky top-0 z-50 !bg-white/95 backdrop-blur px-4 lg:px-12 border-b border-gray-100 flex items-center justify-between"
        style={{
          background: 'rgba(255,255,255,0.95)',
          boxShadow: '0 2px 12px rgba(15, 23, 42, 0.06)',
        }}
      >
        <Link to="/" className="flex items-center gap-2 text-gray-900 font-bold text-lg">
          <RocketOutlined className="text-blue-600" />
          <span>KidyEdu</span>
        </Link>

        <div className="hidden lg:block space-x-6">
          <Space size="large" className="hidden lg:flex">
            {navItems.map((item) =>
              item.sectionId ? (
                <button
                  key={item.to}
                  type="button"
                  onClick={() => handleNavClick(item)}
                  className="!bg-transparent border-0 p-0 m-0 text-[14px] text-blue-600 font-medium  hover:text-blue-500 transition cursor-pointer"
                >
                  {item.label}
                </button>
              ) : (
                <Link
                  key={item.to}
                  to={item.to}
                  className="text-[14px] font-medium text-gray-600 hover:text-blue-600 transition"
                >
                  {item.label}
                </Link>
              )
            )}
          </Space>

          <Space className="hidden lg:flex">
            {currentUser ? (
              <>
                <Link to={dashboardPath}>
                  <Button type="primary">Truy cập bảng điều khiển</Button>
                </Link>
              </>
            ) : (
              <>
                <Link to="/login">
                  <Button>Đăng nhập</Button>
                </Link>
                <Link to="/register">
                  <Button type="primary">Bắt đầu miễn phí</Button>
                </Link>
              </>
            )}
          </Space>
        </div>

        <Dropdown
          open={menuOpen}
          onOpenChange={setMenuOpen}
          trigger={['click']}
          placement="bottomRight"
          popupRender={() => (
            <div className="min-w-[220px] bg-white rounded-lg shadow-lg border border-gray-100 p-3">
              <Space orientation="vertical" size="middle" className="w-full">
                {navItems.map((item) =>
                  item.sectionId ? (
                    <button
                      key={item.to}
                      type="button"
                      className="!bg-transparent border-0 p-0 text-left text-[15px] font-medium text-blue-600 hover:text-blue-500 cursor-pointer"
                      onClick={() => handleNavClick(item, true)}
                    >
                      {item.label}
                    </button>
                  ) : (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="text-[15px] font-medium text-blue-600 hover:text-blue-500"
                      onClick={() => setMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  )
                )}

                <div className="pt-2 border-t border-gray-100">
                  {currentUser ? (
                    <Space orientation="vertical" className="w-full">
                      <div className="text-sm text-gray-700">Xin chào {displayName}</div>
                      <Link to={dashboardPath} onClick={() => setMenuOpen(false)}>
                        <Button type="primary" block>
                          Truy cập bảng điều khiển
                        </Button>
                      </Link>
                    </Space>
                  ) : (
                    <Space orientation="vertical" className="w-full">
                      <Link to="/login" onClick={() => setMenuOpen(false)}>
                        <Button block>Đăng nhập</Button>
                      </Link>
                      <Link to="/register" onClick={() => setMenuOpen(false)}>
                        <Button type="primary" block>
                          Bắt đầu miễn phí
                        </Button>
                      </Link>
                    </Space>
                  )}
                </div>
              </Space>
            </div>
          )}
        >
          <Button type="text" icon={<MenuOutlined />} className="lg:!hidden" />
        </Dropdown>
      </Header>
    </>
  );
};
