import { Tabs } from 'antd';

import RenderGrid from './render-grid';

export const ClassesTabsContent = ({
  activeTab,
  tabItems,
  isOwnerTab,
  activeClasses,
  onTabChange,
  onEdit,
  onDelete,
}: any) => {
  return (
    <>
      <Tabs
        activeKey={activeTab}
        onChange={(key) => onTabChange(key)}
        items={tabItems}
        size="large"
        className="classes-tabs"
      />

      <div className="pt-4">
        <RenderGrid
          list={activeClasses}
          isOwner={isOwnerTab}
          handleEdit={onEdit}
          handleDelete={onDelete}
        />
      </div>
    </>
  );
};
