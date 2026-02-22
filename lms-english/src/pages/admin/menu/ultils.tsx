import type { DataNode } from 'antd/es/tree';
import { Space, type TreeDataNode } from 'antd';
import * as AntIcons from '@ant-design/icons';
import { ModuleContextLabels, type ModuleContext } from '@/lib/enums';
import type { MenuNode, MenuTreeWithContext, SelectOption } from '@/lib/types';
import { isAntDesignIconName, renderAntIcon } from '@/lib/utils/icon';

export const contextKey = (context: any) => `context-${context}`;

export const buildIconOptions = (): SelectOption[] => {
  const iconNames = Object.keys(AntIcons).filter(isAntDesignIconName);
  const uniqueIconNames = Array.from(new Set(iconNames));
  return uniqueIconNames
    .filter((name) => Boolean((AntIcons as Record<string, unknown>)[name]))
    .sort((left, right) => left.localeCompare(right))
    .map((name) => ({
      value: name,
      label: (
        <Space>
          {renderAntIcon(name)}
          <span>{name}</span>
        </Space>
      ),
      searchText: name.toLowerCase(),
    }));
};

export const flattenMenus = (menus: MenuNode[]): MenuNode[] => {
  return menus.flatMap((menu) => [menu, ...flattenMenus(menu.children || [])]);
};

export const toContextTreeData = (menuGroups: MenuTreeWithContext[]): DataNode[] => {
  return menuGroups
    .slice()
    .sort((left, right) => left.context - right.context)
    .map((group) => ({
      key: contextKey(group.context),
      title: ModuleContextLabels[group.context as ModuleContext] || `Context ${group.context}`,
      children: convertTreeNode(group.menus || []),
    }));
};

const convertTreeNode = (nodes: MenuNode[]): TreeDataNode[] => {
  return nodes.map((node) => ({
    key: node.id,
    title: (
      <span className="inline-flex items-center gap-2">
        {' '}
        {renderAntIcon(node.icon, 'text-[14px]')} <span>{`${node.name}`}</span>{' '}
      </span>
    ),
    children: convertTreeNode(node.children || []),
  }));
};
