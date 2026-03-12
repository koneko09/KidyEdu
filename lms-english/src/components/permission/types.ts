import type { TreeDataNode } from 'antd';

export interface PermissionModalProps {
  open: boolean;
  title?: string;
  width?: number;
  selectedPermissionIds?: string[];
  onCancel: () => void;
  onChangeSelected?: (selectedItems: any[]) => void;
}

export interface GroupTreeItem {
  groupKey: string;
  treeData: TreeDataNode[];
}

export interface ContextTabItem {
  context: number;
  contextLabel: string;
  groupTrees: GroupTreeItem[];
}
