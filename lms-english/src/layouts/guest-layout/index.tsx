import { Layout } from 'antd';
import type { FC, ReactNode } from 'react';
import { HeaderSection } from './header-section';
import { FooterSection } from './footer-section';
import { AppScrollTop } from '@/components';

const { Content } = Layout;

interface GuestLayoutProps {
  children: ReactNode;
  contentClassName?: string;
}

export const GuestLayout: FC<GuestLayoutProps> = ({ children, contentClassName }) => {
  return (
    <Layout className="min-h-screen bg-white">
      <HeaderSection />
      <Content className={contentClassName}>{children}</Content>
      <FooterSection />
      <AppScrollTop />
    </Layout>
  );
};
