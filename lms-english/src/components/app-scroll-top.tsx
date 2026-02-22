import { ArrowUpOutlined } from '@ant-design/icons';
import { Button } from 'antd';
import { useEffect, useState, type FC } from 'react';
import { useLocation } from 'react-router-dom';

export const AppScrollTop: FC = () => {
  const [visible, setVisible] = useState(false);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 300);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {visible && (
        <div className="fixed bottom-6 right-6 z-50">
          <Button
            type="default"
            shape="circle"
            icon={<ArrowUpOutlined />}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="border border-gray-300 shadow-lg"
            size="large"
            aria-label="Scroll to top"
          />
        </div>
      )}
    </>
  );
};
