import type { DataNode } from 'antd/es/tree';
import type { TreeDataNode } from 'antd';
import { ModuleContextLabels } from '@/lib/enums/module-context';
import type { ContextTabItem, GroupTreeItem } from './types';

export function collectTreeKeys(nodes: DataNode[]): string[] {
  return nodes.flatMap((node) => {
    const currentKey = node.key ? [String(node.key)] : [];
    const childKeys = node.children ? collectTreeKeys(node.children as DataNode[]) : [];
    return [...currentKey, ...childKeys];
  });
}

export function buildContextTabs(contexts: any[], keyword: string): ContextTabItem[] {
  return contexts
    .map((ctx, ctxIndex) => {
      const contextLabel = ModuleContextLabels[ctx.context as number] ?? `Context ${ctx.context}`;
      const groupPermissions = (ctx?.groupPermissions || []) as any[];

      const groupTrees = groupPermissions
        .map((group: any, index: number) => {
          const allPermissions = (group?.permissions || []) as any[];
          const groupTitle =
            group?.groupPermissionName || group?.groupPermissionCode || 'Nhóm quyền';

          const matchedPermissions = keyword
            ? allPermissions.filter((permission) => {
                const permissionName = String(permission?.permissionName || '').toLowerCase();
                const permissionCode = String(permission?.permissionCode || '').toLowerCase();
                return permissionName.includes(keyword) || permissionCode.includes(keyword);
              })
            : allPermissions;

          const groupMatched = keyword ? String(groupTitle).toLowerCase().includes(keyword) : true;
          const finalPermissions = groupMatched ? allPermissions : matchedPermissions;

          if (!finalPermissions.length) return null;

          const children: TreeDataNode[] = finalPermissions.map((permission: any) => ({
            key: permission.id,
            title: permission.permissionName || permission.permissionCode || 'Quyền',
          }));

          const groupNodeKey = `group-${group?.id || group?.groupPermissionCode || `${ctxIndex}-${index}`}`;

          return {
            groupKey: groupNodeKey,
            treeData: [{ key: groupNodeKey, title: groupTitle, children }] as DataNode[],
          } as GroupTreeItem;
        })
        .filter(Boolean) as GroupTreeItem[];

      return { contextLabel, context: ctx.context as number, groupTrees };
    })
    .filter((ctx) => ctx.groupTrees.length > 0);
}
