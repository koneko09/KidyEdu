import type { Key } from 'react';
import { Tree, type TreeDataNode } from 'antd';
import { collectTreeKeys } from './utils';

interface PermissionGroupTreeProps {
  treeData: TreeDataNode[];
  checkedKeys: Key[];
  onCheck: (keys: Key[] | { checked: Key[] }, treeData: TreeDataNode[]) => void;
}

export function PermissionGroupTree({ treeData, checkedKeys, onCheck }: PermissionGroupTreeProps) {
  const treeKeySet = new Set(collectTreeKeys(treeData));
  const treeCheckedKeys = checkedKeys.map(String).filter((key) => treeKeySet.has(key));

  return (
    <Tree
      checkable
      defaultExpandAll
      treeData={treeData}
      checkedKeys={treeCheckedKeys}
      onCheck={(keys) => onCheck(keys as Key[] | { checked: Key[] }, treeData)}
    />
  );
}
