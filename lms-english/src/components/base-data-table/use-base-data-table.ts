import { useState, useCallback, useEffect, useRef } from 'react';
import { Form } from 'antd';
import { commonService } from '@/api/service/common';
import { notificationService } from '@/api/service/notification';
import { convertDateFields } from '@/lib/utils/common';
import type { PaginationRequest, PaginationModel } from '@/lib/types';
import type { BaseDataTableProps } from './types';

export function useBaseDataTable({
  apiUrl,
  getListMethod = 'getList',
  onGetListSuccess,
  onSearchChange,
  service = commonService,
  createMethod = 'create',
  updateMethod = 'update',
  deleteMethod = 'delete',
  getByIdMethod = 'getById',
  onCreateSuccess,
  onUpdateSuccess,
  onDeleteSuccess,
  onViewRecord,
  initialPaginationRequest,
  onFetchDataReady,
  transformBeforeSubmit,
}: Pick<
  BaseDataTableProps,
  | 'apiUrl'
  | 'getListMethod'
  | 'onGetListSuccess'
  | 'onSearchChange'
  | 'service'
  | 'createMethod'
  | 'updateMethod'
  | 'deleteMethod'
  | 'getByIdMethod'
  | 'onCreateSuccess'
  | 'onUpdateSuccess'
  | 'onDeleteSuccess'
  | 'onViewRecord'
  | 'initialPaginationRequest'
  | 'onFetchDataReady'
  | 'transformBeforeSubmit'
>) {
  const [form] = Form.useForm();
  const [formVisible, setFormVisible] = useState(false);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<any | null>(null);
  const [formMode, setFormMode] = useState<'create' | 'edit' | 'view'>('create');
  const [resetKey, setResetKey] = useState(0);
  const [data, setData] = useState<PaginationModel>({ list: [], totalRow: 0 });
  const [pagination, setPagination] = useState({
    pageIndex: initialPaginationRequest?.pageIndex || 1,
    pageSize: initialPaginationRequest?.pageSize || 20,
  });

  const hasFetchedRef = useRef(false);
  const requestIdRef = useRef(0);
  const currentRequestRef = useRef<PaginationRequest>(
    initialPaginationRequest || { pageIndex: 1, pageSize: 20 }
  );
  const onGetListSuccessRef = useRef(onGetListSuccess);
  const onSearchChangeRef = useRef(onSearchChange);
  const onFetchDataReadyRef = useRef(onFetchDataReady);

  useEffect(() => {
    onGetListSuccessRef.current = onGetListSuccess;
    onSearchChangeRef.current = onSearchChange;
    onFetchDataReadyRef.current = onFetchDataReady;
  }, [onGetListSuccess, onSearchChange, onFetchDataReady]);

  const fetchData = useCallback(
    async (request: PaginationRequest) => {
      const requestId = ++requestIdRef.current;
      try {
        const response = await service[getListMethod](apiUrl, {
          ...request,
          filters: request.filters ? JSON.stringify(request.filters) : null,
        });
        if (requestId !== requestIdRef.current) return;
        if (response.data?.isSuccess === false) {
          notificationService.error(response.data?.message || 'Lấy dữ liệu thất bại');
          return;
        }
        const responseData = response.data?.data || response.data;
        setData({ list: responseData.list || [], totalRow: responseData.totalRow || 0 });
        currentRequestRef.current = request;
        setPagination({
          pageIndex: request.pageIndex || 1,
          pageSize: request.pageSize || 20,
        });
        onGetListSuccessRef.current?.(responseData);
      } catch (error: any) {
        if (requestId !== requestIdRef.current) return;
        notificationService.error('Lỗi khi tải dữ liệu', error.message || undefined);
        setData({ list: [], totalRow: 0 });
      }
    },
    [service, getListMethod, apiUrl]
  );

  useEffect(() => {
    if (!hasFetchedRef.current) {
      hasFetchedRef.current = true;
      fetchData(currentRequestRef.current);
      onFetchDataReadyRef.current?.(() => fetchData(currentRequestRef.current));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearch = useCallback(
    (request: PaginationRequest) => {
      const newRequest = { ...currentRequestRef.current, ...request, pageIndex: 1 };
      fetchData(newRequest);
      onSearchChangeRef.current?.(newRequest);
    },
    [fetchData]
  );

  const handleReset = useCallback(() => setResetKey((prev) => prev + 1), []);

  const handleCreate = useCallback(() => {
    setFormMode('create');
    setSelectedRecord(null);
    form.resetFields();
    setFormVisible(true);
  }, [form]);

  const handleEdit = useCallback(
    async (record: any) => {
      if (!record.id) {
        notificationService.error('Không tìm thấy ID');
        return;
      }
      setFormMode('edit');
      try {
        const response = await service[getByIdMethod](apiUrl, record.id);
        const data = response.data?.data || response.data;
        setSelectedRecord(data);
        form.setFieldsValue(convertDateFields(data));
        setFormVisible(true);
      } catch (error: any) {
        notificationService.error('Lỗi khi tải dữ liệu', error.message || undefined);
      }
    },
    [service, getByIdMethod, apiUrl, form]
  );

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
      try {
        const response = await service[getByIdMethod](apiUrl, record.id);
        const data = response.data?.data || response.data;
        setSelectedRecord(data);
        form.setFieldsValue(convertDateFields(data));
        setFormVisible(true);
      } catch (error: any) {
        notificationService.error('Lỗi khi tải dữ liệu', error.message || undefined);
      }
    },
    [service, getByIdMethod, apiUrl, form, onViewRecord]
  );

  const handleDelete = useCallback((record: any) => {
    setSelectedRecord(record);
    setDeleteModalVisible(true);
  }, []);

  const handleConfirmDelete = useCallback(async () => {
    if (!selectedRecord?.id) {
      notificationService.error('Không tìm thấy ID');
      return;
    }
    try {
      const result = await service[deleteMethod](apiUrl, selectedRecord.id);
      if (result.data?.isSuccess === false) {
        notificationService.error(result.data?.message || 'Xóa thất bại');
      } else {
        notificationService.success('Xóa thành công');
        setDeleteModalVisible(false);
        onDeleteSuccess?.(selectedRecord.id);
        fetchData(currentRequestRef.current);
      }
    } catch (error: any) {
      notificationService.error('Lỗi khi xóa', error.message || undefined);
    }
  }, [selectedRecord, service, deleteMethod, apiUrl, onDeleteSuccess, fetchData]);

  const handleFormSubmit = useCallback(async () => {
    if (formMode === 'view') {
      setFormVisible(false);
      return;
    }
    try {
      const rawValues = await form.validateFields();
      const values = Object.fromEntries(
        Object.entries(rawValues).filter(([, v]) => v !== null && v !== '' && v !== undefined)
      );
      const payload = transformBeforeSubmit
        ? await Promise.resolve(transformBeforeSubmit(values, formMode as 'create' | 'edit'))
        : values;
      if (selectedRecord?.id && formMode === 'edit') {
        const result = await service[updateMethod](apiUrl, selectedRecord.id, payload);
        if (result.data?.isSuccess === false) {
          notificationService.error(result.data?.message || 'Cập nhật thất bại');
        } else {
          notificationService.success('Cập nhật thành công');
          onUpdateSuccess?.(result.data?.data || values);
        }
      } else {
        const result = await service[createMethod](apiUrl, payload);
        if (result.data?.isSuccess === false) {
          notificationService.error(result.data?.message || 'Tạo mới thất bại');
        } else {
          notificationService.success('Tạo mới thành công');
          onCreateSuccess?.(result.data?.data || values);
        }
      }
      setFormVisible(false);
      form.resetFields();
      fetchData(currentRequestRef.current);
    } catch (error: any) {
      if (error.errorFields) return;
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
    transformBeforeSubmit,
  ]);

  const handleFormCancel = useCallback(() => {
    setFormVisible(false);
    form.resetFields();
    setSelectedRecord(null);
  }, [form]);

  const handleTableChange = useCallback(
    (pagination: any) => {
      const newRequest = {
        ...currentRequestRef.current,
        pageIndex: pagination.current || 1,
        pageSize: pagination.pageSize || 20,
      };
      fetchData(newRequest);
    },
    [fetchData]
  );

  return {
    form,
    formVisible,
    formMode,
    deleteModalVisible,
    selectedRecord,
    resetKey,
    data,
    pageIndex: pagination.pageIndex,
    pageSize: pagination.pageSize,
    currentRequestRef,
    handleSearch,
    handleReset,
    handleCreate,
    handleEdit,
    handleView,
    handleDelete,
    handleConfirmDelete,
    handleFormSubmit,
    handleFormCancel,
    handleTableChange,
    setDeleteModalVisible,
  };
}
