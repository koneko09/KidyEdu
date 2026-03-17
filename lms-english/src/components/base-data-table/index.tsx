import { Table, Button, Space, Modal, Form, ConfigProvider } from 'antd';
import { PlusOutlined, ReloadOutlined } from '@ant-design/icons';
import classNames from 'classnames';
import { formTheme } from '@/theme/common-theme';
import { FormSearch } from '@/components/form-search';
import { ConfirmModal } from '@/components/confirm-modal';
import type { BaseDataTableProps } from './types';
import { useBaseDataTable } from './use-base-data-table';
import { buildSttColumn, buildActionColumn } from './table-columns';

export type { BaseDataTableProps };

export const BaseDataTable = ({
  tableName,
  apiUrl,
  columns,
  filters = [],
  getListMethod,
  onGetListSuccess,
  onSearchChange,
  visibleCreate = true,
  visibleEdit = true,
  visibleDelete = true,
  visibleView = true,
  service,
  createMethod,
  updateMethod,
  deleteMethod,
  getByIdMethod,
  formContent,
  formTitle,
  formWidth = 600,
  onCreateSuccess,
  onUpdateSuccess,
  onDeleteSuccess,
  onViewRecord,
  initialPaginationRequest,
  extraAction,
  onFetchDataReady,
  className,
  tableClassName,
  transformBeforeSubmit,
  formProps,
}: BaseDataTableProps) => {
  const {
    form,
    formVisible,
    formMode,
    deleteModalVisible,
    selectedRecord,
    resetKey,
    data,
    pageIndex,
    pageSize,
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
  } = useBaseDataTable({
    apiUrl,
    getListMethod,
    onGetListSuccess,
    onSearchChange,
    service,
    createMethod,
    updateMethod,
    deleteMethod,
    getByIdMethod,
    onCreateSuccess,
    onUpdateSuccess,
    onDeleteSuccess,
    onViewRecord,
    initialPaginationRequest,
    onFetchDataReady,
    transformBeforeSubmit,
  });

  const tableColumns = [
    buildSttColumn(pageIndex, pageSize),
    ...columns,
    buildActionColumn({
      visibleView,
      visibleEdit,
      visibleDelete,
      onView: handleView,
      onEdit: handleEdit,
      onDelete: handleDelete,
      extraAction,
    }),
  ];

  const getFormTitle = () => {
    if (formTitle) return formTitle;
    if (formMode === 'create') return `Thêm mới ${tableName}`;
    if (formMode === 'edit') return `Chỉnh sửa ${tableName}`;
    return `Xem chi tiết ${tableName}`;
  };

  return (
    <div className={classNames('base-data-table space-y-6', className)}>
      {filters.length > 0 && (
        <div className="flex flex-wrap gap-3 justify-between items-center">
          <FormSearch
            filters={filters}
            onSearch={handleSearch}
            resetKey={resetKey}
            initialValues={initialPaginationRequest}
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

      {filters.length === 0 && visibleCreate && (
        <div style={{ marginBottom: 16, textAlign: 'right' }}>
          <Button icon={<PlusOutlined />} type="primary" onClick={handleCreate}>
            Thêm mới
          </Button>
        </div>
      )}

      <Table
        className={tableClassName}
        columns={tableColumns}
        dataSource={data.list}
        rowKey={(record) => record.id || Math.random().toString()}
        scroll={{ x: 'max-content' }}
        onChange={handleTableChange}
        pagination={{
          current: pageIndex,
          pageSize: pageSize,
          total: data.totalRow,
          showSizeChanger: true,
          showTotal: (total, range) => `${range[0]}-${range[1]} của ${total} bản ghi`,
          pageSizeOptions: ['10', '20', '50', '100'],
        }}
      />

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
          <Form form={form} layout="vertical" disabled={formMode === 'view'} {...formProps}>
            {formContent?.(selectedRecord, formMode)}
          </Form>
        </ConfigProvider>
      </Modal>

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
