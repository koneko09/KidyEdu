import { Button } from 'antd';
import { PlusOutlined } from '@ant-design/icons';

export const LessonToolbar = ({ onCreate }: any) => {
  return (
    <div className="flex justify-end">
      <Button icon={<PlusOutlined />} type="primary" onClick={onCreate}>
        Thêm buổi học
      </Button>
    </div>
  );
};
