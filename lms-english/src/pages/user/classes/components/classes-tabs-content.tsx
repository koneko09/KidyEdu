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
  onAvatarUpdated,
}: any) => {
  return (
    <>
      <div
        className="rounded-3xl p-4 md:p-6 border-2 border-white/70 shadow-md"
        style={{ background: 'rgba(255,255,255,0.65)' }}
      >
        <Tabs
          activeKey={activeTab}
          onChange={(key) => onTabChange(key)}
          items={tabItems}
          size="large"
          className="classes-tabs classes-tabs-kids"
        />
      </div>

      <div className="pt-2">
        <RenderGrid
          list={activeClasses}
          isOwner={isOwnerTab}
          handleEdit={onEdit}
          handleDelete={onDelete}
          onAvatarUpdated={onAvatarUpdated}
        />
      </div>
    </>
  );
};
