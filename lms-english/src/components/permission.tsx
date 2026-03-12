import { useCallback, useEffect, useMemo, useState } from 'react';
import type { Key } from 'react';
import { Button, Empty, Input, Modal, Tabs, Tree, type TreeDataNode } from 'antd';
import type { DataNode } from 'antd/es/tree';
import debounce from 'lodash.debounce';
import { permissionService } from '@/api/service/permission';
import { notificationService } from '@/api/service';
import { SafetyOutlined } from '@ant-design/icons';
import { ModuleContextLabels } from '@/lib/enums/module-context';

export interface PermissionModalProps {
  open: boolean;
  title?: string;
  width?: number;
  selectedPermissionIds?: string[];
  onCancel: () => void;
  onChangeSelected?: (selectedItems: any[]) => void;
}

export const PermissionModal = ({
  open,
  title = 'Phân quyền',
  width = 1200,
  selectedPermissionIds,
  onCancel,
  onChangeSelected,
}: PermissionModalProps) => {
  const [contexts, setContexts] = useState<any[]>([]);
  const [checkedKeys, setCheckedKeys] = useState<Key[]>([]);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [debouncedSearchKeyword, setDebouncedSearchKeyword] = useState('');

  const debouncedSetKeyword = useMemo(
    () => debounce((value: string) => setDebouncedSearchKeyword(value), 300),
    []
  );

  useEffect(() => {
    debouncedSetKeyword(searchKeyword);
  }, [searchKeyword, debouncedSetKeyword]);

  useEffect(() => {
    return () => debouncedSetKeyword.cancel();
  }, [debouncedSetKeyword]);

  const permissionMap = useMemo(() => {
    const map = new Map<string, any>();
    contexts.forEach((ctx) => {
      (ctx?.groupPermissions || []).forEach((group: any) => {
        (group?.permissions || []).forEach((permission: any) => {
          if (permission?.id) {
            map.set(permission.id, permission);
          }
        });
      });
    });
    return map;
  }, [contexts]);

  const selectedItems = useMemo(() => {
    return checkedKeys.map((key) => permissionMap.get(String(key))).filter((item) => !!item);
  }, [checkedKeys, permissionMap]);

  const contextTabs = useMemo(() => {
    const keyword = debouncedSearchKeyword.trim().toLowerCase();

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

            const groupMatched = keyword
              ? String(groupTitle).toLowerCase().includes(keyword)
              : true;
            const finalPermissions = groupMatched ? allPermissions : matchedPermissions;

            if (!finalPermissions.length) return null;

            const children: TreeDataNode[] = finalPermissions.map((permission: any) => ({
              key: permission.id,
              title: permission.permissionName || permission.permissionCode || 'Quyền',
            }));

            const groupNodeKey = `group-${group?.id || group?.groupPermissionCode || `${ctxIndex}-${index}`}`;

            return {
              groupKey: groupNodeKey,
              treeData: [
                {
                  key: groupNodeKey,
                  title: groupTitle,
                  children,
                },
              ] as DataNode[],
            };
          })
          .filter(Boolean) as Array<{ groupKey: string; treeData: DataNode[] }>;

        return { contextLabel, context: ctx.context as number, groupTrees };
      })
      .filter((ctx) => ctx.groupTrees.length > 0);
  }, [contexts, debouncedSearchKeyword]);

  const loadData = useCallback(async () => {
    try {
      const response = await permissionService.getAllPermissions();
      const allContexts = response.data?.data || [];
      setContexts(allContexts);
    } catch (error: any) {
      notificationService.error('Không thể tải danh sách quyền', error?.message || undefined);
      setContexts([]);
    }
  }, []);

  const handleInitPermissions = async () => {
    try {
      const response = await permissionService.initPermissions();
      if (response.data?.isSuccess) {
        notificationService.success('Đã tạo quyền mặc định thành công');
        const data = response.data?.data;
        if (
          (data?.TotalModulesAdded ?? 0) +
            (data?.TotalModulesUpdated ?? 0) +
            (data?.TotalModulesDeleted ?? 0) +
            (data?.TotalGroupsAdded ?? 0) +
            (data?.TotalGroupsUpdated ?? 0) +
            (data?.TotalGroupsDeleted ?? 0) +
            (data?.TotalPermissionsAdded ?? 0) +
            (data?.TotalPermissionsUpdated ?? 0) +
            (data?.TotalPermissionsDeleted ?? 0) >
          0
        ) {
          await loadData();
        }
        return;
      }
      notificationService.error(response.data?.message || 'Không thể tạo quyền mặc định');
    } catch (error: any) {
      notificationService.error('Không thể tạo quyền mặc định', error?.message || undefined);
      setContexts([]);
    }
  };

  const handleTreeCheck = useCallback(
    (treeKeys: Key[] | { checked: Key[] }, treeData: DataNode[]) => {
      const nextTreeKeys = (Array.isArray(treeKeys) ? treeKeys : treeKeys.checked).map(String);

      const collectKeys = (nodes: DataNode[]): string[] => {
        return nodes.flatMap((node) => {
          const currentKey = node.key ? [String(node.key)] : [];
          const childKeys = node.children ? collectKeys(node.children as DataNode[]) : [];
          return [...currentKey, ...childKeys];
        });
      };

      const currentTreeAllKeys = new Set(collectKeys(treeData));

      setCheckedKeys((prev) => {
        const preserved = prev.map(String).filter((key) => !currentTreeAllKeys.has(key));

        return Array.from(new Set([...preserved, ...nextTreeKeys]));
      });
    },
    []
  );

  const handleAfterOpenChange = useCallback(
    (opened: boolean) => {
      if (!opened) return;
      setSearchKeyword('');
      setDebouncedSearchKeyword('');
      setCheckedKeys(selectedPermissionIds || []);
      loadData();
    },
    [selectedPermissionIds, loadData]
  );

  const handleSave = useCallback(() => {
    onChangeSelected?.(selectedItems);
  }, [onChangeSelected, selectedItems]);

  function collectTreeKeys(nodes: DataNode[]): string[] {
    return nodes.flatMap((node) => {
      const currentKey = node.key ? [String(node.key)] : [];
      const childKeys = node.children ? collectTreeKeys(node.children as DataNode[]) : [];
      return [...currentKey, ...childKeys];
    });
  }

  const tabItems = contextTabs.map((ctx) => ({
    key: String(ctx.context),
    label: ctx.contextLabel,
    children: (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[50vh] overflow-auto pr-1">
        {ctx.groupTrees.map((groupTree) => (
          <div key={groupTree.groupKey} className="border border-gray-200 rounded p-3">
            {(() => {
              const treeKeySet = new Set(collectTreeKeys(groupTree.treeData));
              const treeCheckedKeys = checkedKeys.map(String).filter((key) => treeKeySet.has(key));

              return (
                <Tree
                  checkable
                  defaultExpandAll
                  treeData={groupTree.treeData}
                  checkedKeys={treeCheckedKeys}
                  onCheck={(keys) =>
                    handleTreeCheck(keys as Key[] | { checked: Key[] }, groupTree.treeData)
                  }
                />
              );
            })()}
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
        <Button key="save" type="primary" onClick={handleSave}>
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
