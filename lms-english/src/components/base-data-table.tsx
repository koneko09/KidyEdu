import { useState, useCallback, useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { Table, Button, Space, Modal, Form, ConfigProvider } from 'antd';
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
  ReloadOutlined,
} from '@ant-design/icons';
import type { ColumnType, TablePaginationConfig } from 'antd/es/table';
import { FormSearch } from './form-search';
import { ConfirmModal } from './confirm-modal';
import { commonService } from '../api/service/common';
import { notificationService } from '../api/service/notification';
import type { PaginationRequest, PaginationFilter, PaginationModel } from '../lib/types';
import classNames from 'classnames';
import { formTheme } from '@/theme/common-theme';
import { convertDateFields } from '@/lib/utils/common';

export interface BaseDataTableProps {
  // Table configuration
  tableName: string;
  apiUrl: string;
  columns: ColumnType<any>[];

  // Data fetching
  getListMethod?: string; // Service method name to get list (default: 'getList')
  onGetListSuccess?: (data: PaginationModel) => void; // Callback when get list success
  onSearchChange?: (request: PaginationRequest) => void; // Callback when search changes

  // Search filters
  filters?: PaginationFilter[];

  // CRUD visibility
  visibleCreate?: boolean;
  visibleEdit?: boolean;
  visibleDelete?: boolean;
  visibleView?: boolean;

  // Service methods
  service?: any;
  createMethod?: string;
  updateMethod?: string;
  deleteMethod?: string;
  getByIdMethod?: string;

  // Form configuration
  formContent?: (record: any | null, mode: 'create' | 'edit' | 'view') => ReactNode;
  formTitle?: string;
  formWidth?: number | string;

  // Callbacks
  onCreateSuccess?: (data: any) => void;
  onUpdateSuccess?: (data: any) => void;
  onDeleteSuccess?: (id: string) => void;
  onViewRecord?: (record: any) => void;

  // Initial pagination
  initialPaginationRequest?: PaginationRequest;

  // Custom actions
  extraAction?: (record: any) => ReactNode;

  // Custom styles
  className?: string;
  tableClassName?: string;
}

/**
 * BaseDataTable Component
 *
 * Full-featured data table with CRUD operations:
 * - Internal data management with auto-refresh
 * - FormSearch with auto-search
 * - Create/Edit/Delete/View actions
 * - Table with built-in pagination
 * - Responsive layout
 * - Confirm delete modal
 * - Create/Edit form modal with validation
 * - Auto fetch data on mount and search changes
 */
export const BaseDataTable = ({
  tableName,
  apiUrl,
  columns,
  filters = [],
  getListMethod = 'getList',
  onGetListSuccess,
  onSearchChange,
  visibleCreate = true,
  visibleEdit = true,
  visibleDelete = true,
  visibleView = true,
  service = commonService,
  createMethod = 'create',
  updateMethod = 'update',
  deleteMethod = 'delete',
  getByIdMethod = 'getById',
  formContent,
  formTitle,
  formWidth = 600,
  onCreateSuccess,
  onUpdateSuccess,
  onDeleteSuccess,
  onViewRecord,
  initialPaginationRequest,
  extraAction,
  className,
  tableClassName,
}: BaseDataTableProps) => {
  const [form] = Form.useForm();
  const [formVisible, setFormVisible] = useState(false);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<any | null>(null);
  const [formMode, setFormMode] = useState<'create' | 'edit' | 'view'>('create');
  const [resetKey, setResetKey] = useState(0);

  // Track if initial fetch has been done
  const hasFetchedRef = useRef(false);

  // Store callbacks in refs to avoid recreating fetchData on every render
  const onGetListSuccessRef = useRef(onGetListSuccess);
  const onSearchChangeRef = useRef(onSearchChange);

  // Update refs when callbacks change
  useEffect(() => {
    onGetListSuccessRef.current = onGetListSuccess;
    onSearchChangeRef.current = onSearchChange;
  }, [onGetListSuccess, onSearchChange]);

  // Internal data state management
  const [data, setData] = useState<PaginationModel>({
    list: [],
    totalRow: 0,
  });
  const currentRequestRef = useRef<PaginationRequest>(
    initialPaginationRequest || {
      pageIndex: 1,
      pageSize: 20,
    }
  );

  /**
   * Fetch data from API
   * This method is called:
   * - On component mount
   * - When search changes
   * - After CRUD operations (create/update/delete)
   */
  const fetchData = useCallback(
    async (request: PaginationRequest) => {
      try {
        const response = await service[getListMethod](apiUrl, {
          ...request,
          filters: request.filters ? JSON.stringify(request.filters) : null,
        });
        if (response.data?.isSuccess === false) {
          notificationService.error(response.data?.message || 'Lấy dữ liệu thất bại');
          return;
        }
        const responseData = response.data?.data || response.data;

        setData({
          list: responseData.list || [],
          totalRow: responseData.totalRow || 0,
        });

        // Update current request ref
        currentRequestRef.current = request;

        // Emit success event using ref
        onGetListSuccessRef.current?.(responseData);
      } catch (error: any) {
        notificationService.error('Lỗi khi tải dữ liệu', error.message || undefined);
        setData({
          list: [],
          totalRow: 0,
        });
      }
    },
    [service, getListMethod, apiUrl]
  );

  // Fetch data on component mount - only once
  useEffect(() => {
    if (!hasFetchedRef.current) {
      hasFetchedRef.current = true;
      fetchData(currentRequestRef.current);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Only run once on mount

  // Handle search changes from FormSearch
  const handleSearch = useCallback(
    (request: PaginationRequest) => {
      const newRequest = {
        ...currentRequestRef.current,
        ...request,
        pageIndex: 1, // Reset to first page on new search
      };

      fetchData(newRequest);
      onSearchChangeRef.current?.(newRequest);
    },
    [fetchData]
  );

  // Handle reset button click
  const handleReset = useCallback(() => {
    setResetKey((prev) => prev + 1);
  }, []);

  // Handle create button click
  const handleCreate = useCallback(() => {
    setFormMode('create');
    setSelectedRecord(null);
    form.resetFields();
    setFormVisible(true);
  }, [form]);

  // Handle edit button click
  const handleEdit = useCallback(
    async (record: any) => {
      if (!record.id) {
        notificationService.error('Không tìm thấy ID');
        return;
      }

      setFormMode('edit');
      setFormVisible(true);

      try {
        // Get record by ID
        const response = await service[getByIdMethod](apiUrl, record.id);
        const data = response.data?.data || response.data;
        setSelectedRecord(data);
        const convertedData = convertDateFields(data);
        form.setFieldsValue(convertedData);
      } catch (error: any) {
        notificationService.error('Lỗi khi tải dữ liệu', error.message || undefined);
        setFormVisible(false);
      }
    },
    [service, getByIdMethod, apiUrl, form]
  );

  // Handle view button click
  const handleView = useCallback(
    async (record: any) => {
      if (onViewRecord) {
        onViewRecord(record);
        return;
      }

      if (!record.id) {
        notificationService.error('Không tìm thấy ID');
        return;
      }

      setFormMode('view');
      setFormVisible(true);

      try {
        // Get record by ID
        const response = await service[getByIdMethod](apiUrl, record.id);
        const data = response.data?.data || response.data;
        setSelectedRecord(data);
        const convertedData = convertDateFields(data);
        form.setFieldsValue(convertedData);
      } catch (error: any) {
        notificationService.error('Lỗi khi tải dữ liệu', error.message || undefined);
        setFormVisible(false);
      }
    },
    [service, getByIdMethod, apiUrl, form, onViewRecord]
  );

  // Handle delete button click
  const handleDelete = useCallback((record: any) => {
    setSelectedRecord(record);
    setDeleteModalVisible(true);
  }, []);

  // Confirm delete
  const handleConfirmDelete = useCallback(async () => {
    if (!selectedRecord?.id) {
      notificationService.error('Không tìm thấy ID');
      return;
    }

    try {
      const deleteResult = await service[deleteMethod](apiUrl, selectedRecord.id);
      if (deleteResult.data?.isSuccess === false) {
        notificationService.error(deleteResult.data?.message || 'Xóa thất bại');
      } else {
        notificationService.success('Xóa thành công');
        setDeleteModalVisible(false);
        onDeleteSuccess?.(selectedRecord.id);
        // Refresh table
        fetchData(currentRequestRef.current);
      }
    } catch (error: any) {
      notificationService.error('Lỗi khi xóa', error.message || undefined);
    }
  }, [selectedRecord, service, deleteMethod, apiUrl, onDeleteSuccess, fetchData]);

  // Handle form submit
  const handleFormSubmit = useCallback(async () => {
    if (formMode === 'view') {
      // Just close modal in view mode
      setFormVisible(false);
      return;
    }

    try {
      // Validate form first
      const rawValues = await form.validateFields();

      const values = Object.fromEntries(
        Object.entries(rawValues).filter(
          ([_, value]) => value !== null && value !== '' && value !== undefined
        )
      );
      if (selectedRecord?.id && formMode === 'edit') {
        // Update existing record
        const updateResult = await service[updateMethod](apiUrl, selectedRecord.id, values);
        if (updateResult.data?.isSuccess === false) {
          notificationService.error(updateResult.data?.message || 'Cập nhật thất bại');
        } else {
          notificationService.success('Cập nhật thành công');
          onUpdateSuccess?.(values);
        }
      } else {
        // Create new record
        const createResult = await service[createMethod](apiUrl, values);
        if (createResult.data?.isSuccess === false) {
          notificationService.error(createResult.data?.message || 'Tạo mới thất bại');
        } else {
          notificationService.success('Tạo mới thành công');
          onCreateSuccess?.(values);
        }
      }

      setFormVisible(false);
      form.resetFields();
      // Refresh table
      fetchData(currentRequestRef.current);
    } catch (error: any) {
      if (error.errorFields) {
        // Validation errors - form will show them
        return;
      }
      notificationService.error('Có lỗi xảy ra', error.message || undefined);
    }
  }, [
    form,
    formMode,
    selectedRecord,
    service,
    updateMethod,
    createMethod,
    apiUrl,
    onUpdateSuccess,
    onCreateSuccess,
    fetchData,
  ]);

  // Handle form cancel
  const handleFormCancel = useCallback(() => {
    setFormVisible(false);
    form.resetFields();
    setSelectedRecord(null);
  }, [form]);

  // STT column
  const sttColumn: ColumnType<any> = {
    title: 'STT',
    key: 'stt',
    width: 60,
    align: 'center',
    render: (_: any, __: any, index: number) => {
      const { pageIndex = 1, pageSize = 20 } = currentRequestRef.current;
      return (pageIndex - 1) * pageSize + index + 1;
    },
  };

  // Action column
  const actionColumn: ColumnType<any> = {
    title: 'Thao tác',
    key: 'action',
    fixed: 'right',
    width: 120,
    align: 'center',
    render: (_: any, record: any) => (
      <Space size="small">
        {visibleView && (
          <Button
            type="text"
            icon={<EyeOutlined />}
            onClick={() => handleView(record)}
            title="Xem chi tiết"
          />
        )}
        {visibleEdit && (
          <Button
            type="text"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
            title="Sửa"
          />
        )}
        {visibleDelete && (
          <Button
            type="text"
            danger
            icon={<DeleteOutlined />}
            onClick={() => handleDelete(record)}
            title="Xóa"
          />
        )}
        {extraAction?.(record)}
      </Space>
    ),
  };

  // Combine columns with STT and action column
  const tableColumns = [sttColumn, ...columns, actionColumn];

  // Handle table pagination change
  const handleTableChange = useCallback(
    (pagination: TablePaginationConfig) => {
      const page = pagination.current || 1;
      const pageSize = pagination.pageSize || 20;
      const newRequest = {
        ...currentRequestRef.current,
        pageIndex: page,
        pageSize,
      };
      fetchData(newRequest);
    },
    [fetchData]
  );

  // Form modal title
  const getFormTitle = () => {
    if (formTitle) return formTitle;
    if (formMode === 'create') return `Thêm mới ${tableName}`;
    if (formMode === 'edit') return `Chỉnh sửa ${tableName}`;
    return `Xem chi tiết ${tableName}`;
  };

  return (
    <div className={classNames('base-data-table space-y-6', className)}>
      {/* Search Form & Action Buttons */}
      {filters.length > 0 && (
        <div className="flex flex-wrap gap-3 justify-between items-center">
          <FormSearch
            filters={filters}
            onSearch={handleSearch}
            resetKey={resetKey}
            initialValues={currentRequestRef.current}
          />
          <Space>
            <Button icon={<ReloadOutlined />} onClick={handleReset}>
              Đặt lại
            </Button>
            {visibleCreate && (
              <Button icon={<PlusOutlined />} type="primary" onClick={handleCreate}>
                Thêm mới
              </Button>
            )}
          </Space>
        </div>
      )}

      {/* If no filters, show create button separately */}
      {filters.length === 0 && visibleCreate && (
        <div style={{ marginBottom: 16, textAlign: 'right' }}>
          <Button icon={<PlusOutlined />} type="primary" onClick={handleCreate}>
            Thêm mới
          </Button>
        </div>
      )}

      {/* Data Table with built-in pagination */}
      <Table
        className={tableClassName}
        columns={tableColumns}
        dataSource={data.list}
        rowKey={(record) => record.id || Math.random().toString()}
        scroll={{ x: 'max-content' }}
        onChange={handleTableChange}
        pagination={{
          current: currentRequestRef.current.pageIndex || 1,
          pageSize: currentRequestRef.current.pageSize || 20,
          total: data.totalRow,
          showSizeChanger: true,
          showTotal: (total, range) => `${range[0]}-${range[1]} của ${total} bản ghi`,
          pageSizeOptions: ['10', '20', '50', '100'],
        }}
      />

      {/* Create/Edit Form Modal */}
      <Modal
        title={getFormTitle()}
        open={formVisible}
        onCancel={handleFormCancel}
        onOk={handleFormSubmit}
        width={formWidth}
        className="!max-h-screen !overflow-y-auto !top-[10px]"
        okText={formMode === 'create' ? 'Tạo mới' : formMode === 'edit' ? 'Cập nhật' : 'Đóng'}
        cancelText="Hủy"
        okButtonProps={{ style: formMode === 'view' ? { display: 'none' } : {} }}
      >
        <ConfigProvider theme={formTheme}>
          <Form form={form} layout="vertical" disabled={formMode === 'view'}>
            {formContent?.(selectedRecord, formMode)}
          </Form>
        </ConfigProvider>
      </Modal>

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        open={deleteModalVisible}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteModalVisible(false)}
        title="Xác nhận xóa"
        content={
          <>
            <p>
              Bạn có chắc chắn muốn xóa <strong>{tableName}</strong> này không?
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

export default BaseDataTable;
