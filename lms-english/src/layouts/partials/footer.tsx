import { Layout, Space } from 'antd';

const { Footer } = Layout;

export const AppFooter: React.FC<{ containerClassName?: string }> = ({
  containerClassName = '',
}) => {
  return (
    <Footer className={`bg-white border-t  border-gray-200 px-6 py-4 ${containerClassName}`}>
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        <div className="text-sm text-gray-600">
          LMS English © {new Date().getFullYear()}. All rights reserved.
        </div>
        <Space size="middle" className="text-sm text-gray-600">
          <a href="#" className="hover:text-blue-500 transition-colors">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-blue-500 transition-colors">
            Terms of Service
          </a>
          <a href="#" className="hover:text-blue-500 transition-colors">
            Support
          </a>
        </Space>
      </div>
    </Footer>
  );
};
