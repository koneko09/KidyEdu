import { Button, Dropdown } from 'antd';
import { MoreOutlined } from '@ant-design/icons';

export const JoinCodePanel = ({ joinCode, menuItems }: any) => {
  return (
    <div className="space-y-4 lg:col-span-1">
      <div className="bg-white border border-gray-200 rounded-xl p-4">
        <div className="flex items-center justify-between gap-4">
          <div className="text-base font-semibold text-gray-800 mb-3">Mã lớp</div>
          <Dropdown menu={{ items: menuItems }} placement="bottom">
            <Button icon={<MoreOutlined />} />
          </Dropdown>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-lg text-gray-700 tracking-wide">{joinCode || '---'}</span>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl p-4">
        <div className="text-base font-semibold text-gray-800 mb-3">Sắp đến hạn</div>
        <p className="text-sm text-gray-500">Không có bài tập nào sắp đến hạn</p>
      </div>
    </div>
  );
};
