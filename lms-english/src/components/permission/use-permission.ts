import { useCallback, useEffect, useMemo, useState } from 'react';
import type { Key } from 'react';
import type { DataNode } from 'antd/es/tree';
import debounce from 'lodash.debounce';
import { permissionService } from '@/api/service/permission';
import { notificationService } from '@/api/service';
import { buildContextTabs } from './utils';

export function usePermission(selectedPermissionIds?: string[]) {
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

  const contextTabs = useMemo(
    () => buildContextTabs(contexts, debouncedSearchKeyword.trim().toLowerCase()),
    [contexts, debouncedSearchKeyword]
  );

  const loadData = useCallback(async () => {
    try {
      const response = await permissionService.getAllPermissions();
      setContexts(response.data?.data || []);
    } catch (error: any) {
      notificationService.error('Không thể tải danh sách quyền', error?.message || undefined);
      setContexts([]);
    }
  }, []);

  const handleInitPermissions = useCallback(async () => {
    try {
      const response = await permissionService.initPermissions();
      if (response.data?.isSuccess) {
        notificationService.success('Đã tạo quyền mặc định thành công');
        const data = response.data?.data;
        const hasChanges =
          (data?.TotalModulesAdded ?? 0) +
            (data?.TotalModulesUpdated ?? 0) +
            (data?.TotalModulesDeleted ?? 0) +
            (data?.TotalGroupsAdded ?? 0) +
            (data?.TotalGroupsUpdated ?? 0) +
            (data?.TotalGroupsDeleted ?? 0) +
            (data?.TotalPermissionsAdded ?? 0) +
            (data?.TotalPermissionsUpdated ?? 0) +
            (data?.TotalPermissionsDeleted ?? 0) >
          0;
        if (hasChanges) await loadData();
        return;
      }
      notificationService.error(response.data?.message || 'Không thể tạo quyền mặc định');
    } catch (error: any) {
      notificationService.error('Không thể tạo quyền mặc định', error?.message || undefined);
      setContexts([]);
    }
  }, [loadData]);

  const handleTreeCheck = useCallback(
    (treeKeys: Key[] | { checked: Key[] }, treeData: DataNode[]) => {
      const nextTreeKeys = (Array.isArray(treeKeys) ? treeKeys : treeKeys.checked).map(String);

      const collectKeys = (nodes: DataNode[]): string[] =>
        nodes.flatMap((node) => {
          const currentKey = node.key ? [String(node.key)] : [];
          const childKeys = node.children ? collectKeys(node.children as DataNode[]) : [];
          return [...currentKey, ...childKeys];
        });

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

  return {
    contextTabs,
    checkedKeys,
    searchKeyword,
    selectedItems,
    setSearchKeyword,
    handleTreeCheck,
    handleAfterOpenChange,
    handleInitPermissions,
  };
}
