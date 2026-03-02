import { useEffect, useMemo, useState } from 'react';
import type { Key } from 'react';
import { Form } from 'antd';
import { ENDPOINTS } from '@/api/endpoint';
import { commonService } from '@/api/service';
import { notificationService } from '@/api/service/notification';
import { ModuleContext } from '@/lib/enums';
import type { MenuNode, MenuTreeWithContext, PaginationRequest } from '@/lib/types';
import { MenuTreeCard } from './components/menu-tree-card';
import { MenuFormCard } from './components/menu-form-card';
import { buildIconOptions, flattenMenus, toContextTreeData } from './ultils';
import { ConfirmModal } from '@/components';

export const AdminMenuPage = () => {
  const [form] = Form.useForm<any>();
  const iconOptions = useMemo(() => buildIconOptions(), []);
  const [menuGroups, setMenuGroups] = useState<MenuTreeWithContext[]>([]);

  const [deleteModalVisible, setDeleteModalVisible] = useState(false);

  const [selectedMenu, setSelectedMenu] = useState<MenuNode | null>(null);
  const [selectedContext, setSelectedContext] = useState<number>(ModuleContext.ADMIN);

  const treeData = useMemo(() => toContextTreeData(menuGroups), [menuGroups]);

  const currentContextMenus = useMemo(() => {
    const group = menuGroups.find((item) => item.context === selectedContext);
    return group?.menus || [];
  }, [menuGroups, selectedContext]);

  const parentOptions = useMemo(() => {
    return currentContextMenus
      .filter((menu) => menu.id !== selectedMenu?.id)
      .map((menu) => ({ value: menu.id, label: menu.name }));
  }, [currentContextMenus, selectedMenu?.id]);

  const resetCreateForm = () => {
    setSelectedMenu(null);
    form.resetFields();
  };

  const fetchMenus = async () => {
    const request: PaginationRequest = {
      pageIndex: 1,
      pageSize: 999,
    };
    try {
      const response = await commonService.getList(ENDPOINTS.API_MENU, request);
      if (response.data?.isSuccess === false) {
        notificationService.error(response.data?.message || 'Lấy danh sách chức năng thất bại');
        return;
      }
      const data = response.data?.data || [];
      setMenuGroups(data);
    } catch (error: any) {
      notificationService.error('Không thể tải danh sách menu', error?.message);
    }
  };

  useEffect(() => {
    (async () => {
      await fetchMenus();
    })();
  }, []);

  const handleTreeSelect = (keys: Key[]) => {
    const selectedKey = String(keys?.[0] || '');
    if (!selectedKey) return;

    if (selectedKey.startsWith('context-')) {
      const contextValue = Number(selectedKey.replace('context-', ''));
      setSelectedContext(contextValue);
      resetCreateForm();
      return;
    }

    // Tìm menu được chọn
    let foundMenu: MenuNode | undefined;

    for (const group of menuGroups) {
      const flatMenus = flattenMenus(group.menus || []);
      const menu = flatMenus.find((m) => m.id === selectedKey);
      if (menu) {
        foundMenu = menu;
        setSelectedContext(group.context);
        break;
      }
    }

    if (!foundMenu) return;
    setSelectedMenu(foundMenu);
    form.setFieldsValue(foundMenu);
  };

  const handleSave = async () => {
    try {
      const rawValues = await form.validateFields();

      const values = Object.fromEntries(
        Object.entries(rawValues).filter(
          ([, value]) => value !== null && value !== '' && value !== undefined
        )
      );

      if (selectedMenu?.id) {
        const response = await commonService.update(ENDPOINTS.API_MENU, selectedMenu.id, values);
        if (response.data?.isSuccess === false) {
          notificationService.error(response.data?.message || 'Cập nhật chức năng thất bại');
          return;
        }
        notificationService.success('Cập nhật chức năng thành công');
      } else {
        const response = await commonService.create(ENDPOINTS.API_MENU, values);
        if (response.data?.isSuccess === false) {
          notificationService.error(response.data?.message || 'Tạo chức năng thất bại');
          return;
        }
        notificationService.success('Tạo chức năng thành công');
      }

      await fetchMenus();
      resetCreateForm();
    } catch (error: any) {
      if (!error?.errorFields) {
        notificationService.error('Có lỗi khi lưu chức năng', error?.message);
      }
    }
  };

  const handleDelete = () => {
    if (!selectedMenu?.id) {
      notificationService.warning('Vui lòng chọn chức năng cần xóa');
      return;
    }
    setDeleteModalVisible(true);
  };

  const handleConfirmDelete = async () => {
    try {
      if (!selectedMenu?.id) return;
      const response = await commonService.delete(ENDPOINTS.API_MENU, selectedMenu.id);
      if (response.data?.isSuccess === false) {
        notificationService.error(response.data?.message || 'Xóa chức năng thất bại');
        return;
      }
      notificationService.success('Xóa chức năng thành công');
      await fetchMenus();
      resetCreateForm();
    } catch (error: any) {
      notificationService.error('Có lỗi khi xóa chức năng', error?.message);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Quản lý chức năng</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1">
          <MenuTreeCard
            treeData={treeData}
            onSelect={handleTreeSelect}
            onCreate={() => resetCreateForm()}
          />
        </div>

        <div className="md:col-span-2">
          <MenuFormCard
            form={form}
            selectedMenu={selectedMenu}
            iconOptions={iconOptions}
            parentOptions={parentOptions}
            onSave={handleSave}
            onDelete={handleDelete}
            onHandleModuleChange={(context) => setSelectedContext(context)}
          />
        </div>
      </div>
      <ConfirmModal
        open={deleteModalVisible}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteModalVisible(false)}
        title="Xác nhận xóa"
        content={
          <>
            <p>
              Bạn có chắc chắn muốn xóa <strong>chức năng</strong> này không?
            </p>
            <p style={{ color: '#999' }}>Hành động này không thể hoàn tác.</p>
          </>
        }
        okText="Xóa"
        okButtonProps={{ danger: true }}
        type="warning"
      />
    </div>
  );
};
