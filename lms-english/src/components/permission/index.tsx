import type { Key } from 'react';
import { Button, Empty, Input, Modal, Tabs } from 'antd';
import type { DataNode } from 'antd/es/tree';
import { SafetyOutlined } from '@ant-design/icons';
import type { PermissionModalProps } from './types';
import { usePermission } from './use-permission';
import { PermissionGroupTree } from './permission-group-tree';

export type { PermissionModalProps };

export const PermissionModal = ({
  open,
  title = 'Phân quyền',
  width = 1200,
  selectedPermissionIds,
  onCancel,
  onChangeSelected,
}: PermissionModalProps) => {
  const {
    contextTabs,
    checkedKeys,
    searchKeyword,
    selectedItems,
    setSearchKeyword,
    handleTreeCheck,
    handleAfterOpenChange,
    handleInitPermissions,
  } = usePermission(selectedPermissionIds);

  const tabItems = contextTabs.map((ctx) => ({
    key: String(ctx.context),
    label: ctx.contextLabel,
    children: (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[50vh] overflow-auto pr-1">
        {ctx.groupTrees.map((groupTree) => (
          <div key={groupTree.groupKey} className="border border-gray-200 rounded p-3">
            <PermissionGroupTree
              treeData={groupTree.treeData}
              checkedKeys={checkedKeys}
              onCheck={(keys) =>
                handleTreeCheck(
                  keys as Key[] | { checked: Key[] },
                  groupTree.treeData as DataNode[]
                )
              }
            />
          </div>
        ))}
      </div>
    ),
  }));

  return (
    <Modal
      title={title}
      open={open}
      onCancel={onCancel}
      width={width}
      footer={[
        <Button key="cancel" onClick={onCancel}>
          Hủy
        </Button>,
        <Button key="save" type="primary" onClick={() => onChangeSelected?.(selectedItems)}>
          Lưu quyền
        </Button>,
      ]}
      afterOpenChange={handleAfterOpenChange}
    >
      <div className="mb-3 flex flex-wrap gap-3">
        <Input.Search
          allowClear
          placeholder="Tìm kiếm nhóm quyền / quyền"
          value={searchKeyword}
          onChange={(e) => setSearchKeyword(e.target.value)}
          className="flex-1"
        />
        <Button type="primary" onClick={handleInitPermissions} icon={<SafetyOutlined />}>
          Tạo quyền mặc định
        </Button>
      </div>
      {contextTabs.length > 0 ? (
        <Tabs items={tabItems} />
      ) : (
        <Empty description="Không có dữ liệu quyền" />
      )}
    </Modal>
  );
};

export default PermissionModal;
