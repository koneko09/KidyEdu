import React from "react";
import { Layout } from "antd";

const { Content } = Layout;

interface ContentProps {
  children?: React.ReactNode;
}

export const MainContent: React.FC<ContentProps> = ({ children }) => {
  return (
    <Content className="bg-gray-100 flex-1 ">
      <div className="w-full mx-auto px-6 py-6">
        {children || <div>Content</div>}
      </div>
    </Content>
  );
};
