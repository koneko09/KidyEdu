import { Button, Space } from 'antd';
import { PlusOutlined, ReloadOutlined } from '@ant-design/icons';

import { FormSearch } from '@/components/form-search';

import { quizFilters } from '../constants';

export const QuizToolbar = ({ onSearch, resetKey, initialValues, onReset, onCreate }: any) => {
  return (
    <div className="flex flex-wrap gap-3 justify-between items-center">
      <FormSearch
        filters={quizFilters}
        onSearch={onSearch}
        resetKey={resetKey}
        initialValues={initialValues}
      />
      <Space>
        <Button icon={<ReloadOutlined />} onClick={onReset}>
          Đặt lại
        </Button>
        <Button icon={<PlusOutlined />} type="primary" onClick={onCreate}>
          Thêm mới
        </Button>
      </Space>
    </div>
  );
};
