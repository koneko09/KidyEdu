import { PlusOutlined } from '@ant-design/icons';
import { Button, Card, Empty, Space, Tree, type TreeDataNode } from 'antd';
import type { Key } from 'react';

type MenuTreeCardProps = {
  treeData: TreeDataNode[];
  onSelect: (keys: Key[]) => void;
  onCreate: () => void;
};

export const MenuTreeCard = ({
  treeData,

  onSelect,
  onCreate,
}: MenuTreeCardProps) => {
  return (
    <Card
      extra={
        <Space>
          <Button size="small" icon={<PlusOutlined />} onClick={onCreate}></Button>
        </Space>
      }
      className="h-full"
    >
      {treeData != null && treeData.length === 0 ? (
        <div className="h-[520px] flex items-center justify-center">
          <Empty description="Chưa có dữ liệu menu" />
        </div>
      ) : (
        <Tree treeData={treeData} defaultExpandAll onSelect={onSelect} className="min-h-[520px]" />
      )}
    </Card>
  );
};
