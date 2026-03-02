import { Button, Space } from 'antd';
import { PlusOutlined, ReloadOutlined } from '@ant-design/icons';

import { FormSearch } from '@/components/form-search';

import { filters } from '../constant';

export function QuestionsToolbar({
  handleSearch,
  resetKey,
  requestSnapshot,
  handleReset,
  openCreateModal,
}: any) {
  return (
    <div className="flex flex-wrap gap-3 justify-between items-center">
      <FormSearch
        filters={filters}
        onSearch={handleSearch}
        resetKey={resetKey}
        initialValues={requestSnapshot}
      />

      <Space>
        <Button icon={<ReloadOutlined />} onClick={handleReset}>
          Đặt lại
        </Button>
        <Button icon={<PlusOutlined />} type="primary" onClick={openCreateModal}>
          Thêm mới
        </Button>
      </Space>
    </div>
  );
}
