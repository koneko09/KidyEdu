import { Button, Card, Form, Input, InputNumber, Select, TreeSelect } from 'antd';
import type { FormInstance } from 'antd/es/form';
import { CommonStatusOptions } from '@/lib/constants';
import type { MenuNode, PaginationRequest, SelectOption } from '@/lib/types';
import {
  FilterOperator,
  FilterType,
  ModuleContext,
  ModuleContextLabels,
  ModuleStatus,
} from '@/lib/enums';
import { useEffect, useMemo, useState } from 'react';
import type { UIEvent } from 'react';
import { commonService, notificationService, permissionService } from '@/api/service';
import { ENDPOINTS } from '@/api/endpoint';
import { PermissionModal } from '@/components';

type MenuFormCardProps = {
  form: FormInstance<any>;
  selectedMenu: MenuNode | null;
  iconOptions: SelectOption[];
  parentOptions: { value: string; label: string }[];
  onSave: () => void;
  onDelete: () => void;
  onHandleModuleChange?: (context: ModuleContext) => void;
};

export const MenuFormCard = ({
  form,
  selectedMenu,
  iconOptions,
  parentOptions,
  onSave,
  onDelete,
  onHandleModuleChange,
}: MenuFormCardProps) => {
  const ICON_PAGE_SIZE = 80;
  const [modules, setModules] = useState<any>(null);
  const [selectedModule, setSelectedModule] = useState<any>(null);
  const [permissionModalOpen, setPermissionModalOpen] = useState(false);
  const [selectedPermissionIds, setSelectedPermissionIds] = useState<string[]>([]);
  const [iconSearchKeyword, setIconSearchKeyword] = useState('');
  const [iconVisibleCount, setIconVisibleCount] = useState(ICON_PAGE_SIZE);

  useEffect(() => {
    const fetchModules = async () => {
      const request: PaginationRequest = {
        pageIndex: 1,
        pageSize: 1000,
        filters: [
          {
            filterFields: ['Status'],
            value: ModuleStatus.ENABLE, // Filter value
            condition: FilterOperator.EQUALS, // Comparison operator: '==', '!=', '>', '<', '>=', '<='
            filterType: FilterType.SELECT,
          },
        ],
      };

      try {
        const response = await commonService.getList(ENDPOINTS.API_MODULE, {
          ...request,
          filters: JSON.stringify(request.filters),
        });
        const data = response.data?.data.list || [];
        console.log(data);

        setModules(data);
      } catch (error: any) {
        notificationService.error('Không thể tải danh sách module', error?.message);
      }
    };
    fetchModules();
  }, []);

  const treeData = useMemo(() => {
    if (!modules) return [];

    const grouped = modules.reduce((acc: any, item: any) => {
      const contextKey = item.context;
      if (!acc[contextKey]) acc[contextKey] = [];
      acc[contextKey].push(item);
      return acc;
    }, {});

    return Object.keys(grouped).map((contextKey) => {
      const context = Number(contextKey);
      return {
        value: `context-${context}`,
        title: ModuleContextLabels[context] || `Context ${context}`,
        selectable: false,
        children: grouped[contextKey].map((item: any) => ({
          value: String(item.id),
          title: item.moduleName,
        })),
      };
    });
  }, [modules]);

  const selectModule = (value: string) => {
    const selectedModule = modules?.find((item: any) => item.id === value);
    if (selectedModule) {
      setSelectedModule(selectedModule);
      onHandleModuleChange?.(selectedModule.context);
    }
  };

  const targetOptions: SelectOption[] = [
    { value: '_self', label: 'Mở trong tab hiện tại' },
    { value: '_blank', label: 'Mở trong tab mới' },
  ];

  const filteredIconOptions = useMemo(() => {
    const keyword = iconSearchKeyword.trim().toLowerCase();
    if (!keyword) return iconOptions;

    return iconOptions.filter((option: any) => {
      const searchText = String(option?.searchText || option?.value || '').toLowerCase();
      return searchText.includes(keyword);
    });
  }, [iconOptions, iconSearchKeyword]);

  const visibleIconOptions = useMemo(() => {
    return filteredIconOptions.slice(0, iconVisibleCount);
  }, [filteredIconOptions, iconVisibleCount]);

  const handleIconSearch = (value: string) => {
    setIconSearchKeyword(value);
    setIconVisibleCount(ICON_PAGE_SIZE);
  };

  const handleIconPopupScroll = (event: UIEvent<HTMLDivElement>) => {
    const target = event.currentTarget;
    const isNearBottom = target.scrollTop + target.clientHeight >= target.scrollHeight - 24;
    if (!isNearBottom) return;

    setIconVisibleCount((prev) => {
      if (prev >= filteredIconOptions.length) return prev;
      return Math.min(prev + ICON_PAGE_SIZE, filteredIconOptions.length);
    });
  };

  const handleOpenPermission = async () => {
    if (!selectedMenu?.id) {
      notificationService.warning('Vui lòng lưu menu trước khi phân quyền');
      return;
    }

    try {
      const response = await permissionService.getMenuPermission(selectedMenu.id);
      const data = response.data?.data || response.data || [];
      const ids = (data as any[]).map((item: any) => item.id).filter(Boolean);
      setSelectedPermissionIds(ids);
      setPermissionModalOpen(true);
    } catch (error: any) {
      notificationService.error('Không thể tải quyền của menu', error?.message);
    }
  };

  const handlePermissionSelected = async (items: any[]) => {
    if (!selectedMenu?.id) {
      notificationService.warning('Vui lòng chọn menu cần lưu quyền');
      return;
    }

    const ids = (items || []).map((item: any) => item?.id).filter(Boolean);
    setSelectedPermissionIds(ids);

    try {
      const response = await permissionService.setMenuPermission(selectedMenu.id, ids);
      if (response.data?.isSuccess === false) {
        notificationService.error(response.data?.message || 'Lưu phân quyền thất bại');
        return;
      }
      notificationService.success('Lưu phân quyền thành công');
      setPermissionModalOpen(false);
    } catch (error: any) {
      notificationService.error('Lưu phân quyền thất bại', error?.message);
    }
  };

  return (
    <Card title={selectedMenu ? `Sửa menu: ${selectedMenu.name}` : 'Thêm menu mới'}>
      <Form layout="vertical" form={form}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Form.Item
            name="name"
            label="Tên menu"
            rules={[{ required: true, message: 'Vui lòng nhập tên menu' }]}
          >
            <Input placeholder="Nhập tên menu" />
          </Form.Item>

          <Form.Item name="icon" label="Biểu tượng">
            <Select
              showSearch
              filterOption={false}
              onSearch={handleIconSearch}
              onPopupScroll={handleIconPopupScroll}
              allowClear
              options={visibleIconOptions}
              placeholder="Chọn biểu tượng"
              popupMatchSelectWidth={false}
            />
          </Form.Item>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Form.Item name="parentId" label="Menu cha">
            <Select allowClear options={parentOptions} placeholder="Chọn menu cha (nếu có)" />
          </Form.Item>
          <Form.Item
            name="moduleId"
            label="Module"
            rules={[{ required: true, message: 'Vui lòng chọn module' }]}
          >
            <TreeSelect
              showSearch
              placeholder="Chọn module"
              allowClear
              onChange={selectModule}
              treeData={treeData}
            />
          </Form.Item>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Form.Item name="url" label="URL">
            <Input placeholder="Nhập URL" />
          </Form.Item>
          <Form.Item name="target" label="Kiểu mở liên kết">
            <Select placeholder="Chọn kiểu mở liên kết" options={targetOptions} allowClear />
          </Form.Item>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Form.Item name="priority" label="Thứ tự ưu tiên">
            <InputNumber placeholder="Nhập thứ tự ưu tiên" min={1} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item
            name="status"
            label="Trạng thái"
            rules={[{ required: true, message: 'Vui lòng chọn trạng thái' }]}
          >
            <Select allowClear placeholder="Chọn trạng thái" options={CommonStatusOptions} />
          </Form.Item>
        </div>

        <div className="mt-4 flex items-center gap-3">
          <Button type="primary" onClick={onSave}>
            Lưu
          </Button>
          {selectedModule?.context !== ModuleContext.USER && (
            <Button onClick={handleOpenPermission}>Phân quyền</Button>
          )}
          <Button danger onClick={onDelete} disabled={!selectedMenu?.id}>
            Xóa
          </Button>
        </div>
      </Form>

      <PermissionModal
        open={permissionModalOpen}
        onCancel={() => setPermissionModalOpen(false)}
        selectedPermissionIds={selectedPermissionIds}
        onChangeSelected={handlePermissionSelected}
      />
    </Card>
  );
};
