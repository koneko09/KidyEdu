import { Button } from 'antd';
import { PlusOutlined, TeamOutlined } from '@ant-design/icons';

export const ClassesHeader = ({ onCreate, onJoin }: any) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Lớp học</h1>
        <p className="text-sm text-gray-500 mt-1">Quản lý và tham gia các lớp học của bạn</p>
      </div>

      <div className="flex gap-3">
        <Button icon={<PlusOutlined />} type="primary" size="large" onClick={onCreate}>
          Tạo lớp học
        </Button>
        <Button icon={<TeamOutlined />} size="large" onClick={onJoin}>
          Tham gia lớp học
        </Button>
      </div>
    </div>
  );
};
