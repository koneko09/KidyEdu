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
        <Button
          icon={<ReloadOutlined />}
          onClick={onReset}
          className="rounded-xl font-semibold"
          style={{ fontFamily: "'Fredoka', sans-serif" }}
        >
          Đặt lại
        </Button>
        {onCreate && (
          <Button
            icon={<PlusOutlined />}
            type="primary"
            onClick={onCreate}
            className="rounded-xl font-semibold !px-5"
            style={{
              fontFamily: "'Fredoka', sans-serif",
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              border: 'none',
            }}
          >
            Thêm mới
          </Button>
        )}
      </Space>
    </div>
  );
};
