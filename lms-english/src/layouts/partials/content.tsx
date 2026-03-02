import React from 'react';
import { Layout } from 'antd';
import classNames from 'classnames';

const { Content } = Layout;

interface ContentProps {
  children?: React.ReactNode;
  contentClassName?: string;
}

export const MainContent: React.FC<ContentProps> = ({ children, contentClassName }) => {
  return (
    <Content className={classNames('bg-gray-100 flex-1', contentClassName)}>
      <div className="w-full mx-auto">{children || <div>Content</div>}</div>
    </Content>
  );
};
