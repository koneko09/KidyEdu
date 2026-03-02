import { Layout } from 'antd';
import type { FC, ReactNode } from 'react';

import { AppScrollTop } from '@/components';
import { HeaderSection } from './header';
import { FooterSection } from './footer';

const { Content } = Layout;

interface GuestLayoutProps {
  children: ReactNode;
  contentClassName?: string;
}

export const GuestLayout: FC<GuestLayoutProps> = ({ children, contentClassName }) => {
  return (
    <Layout className="min-h-screen bg-white flex flex-col">
      <HeaderSection />
      <Content className={`flex-1 ${contentClassName || ''}`}>{children}</Content>
      <FooterSection />
      <AppScrollTop />
    </Layout>
  );
};
