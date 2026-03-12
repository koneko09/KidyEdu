import type { FC } from 'react';
import { Tabs } from 'antd';
import type { TabsProps } from 'antd';

export type ClassTabKey = 'stream' | 'quiz' | 'lessons' | 'requests' | 'people' | 'grades';

interface ClassDetailTabsProps {
  items: TabsProps['items'];
  activeKey: ClassTabKey;
  onChange: (key: ClassTabKey) => void;
}

export const ClassDetailTabs: FC<ClassDetailTabsProps> = ({ items, activeKey, onChange }) => {
  return (
    <div className="pt-2">
      <Tabs
        activeKey={activeKey}
        onChange={(key) => onChange(key as ClassTabKey)}
        items={items}
        className="class-detail-tabs"
      />
    </div>
  );
};
