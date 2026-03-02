import { Button, Space, Tag } from 'antd';
import { DeleteOutlined, EditOutlined, EyeOutlined } from '@ant-design/icons';

import { CommonStatus } from '@/lib/enums/status';

import { AssignmentTypeMeta } from './constants';

export const buildAssignmentCollapseItems = ({
  assignments,
  requestSnapshot,
  onView,
  onEdit,
  onDelete,
}: any) => {
  return assignments.map((item: any, index: number) => {
    const typeMeta = AssignmentTypeMeta[item.type];
    const assignmentOrder =
      ((requestSnapshot.pageIndex || 1) - 1) * (requestSnapshot.pageSize || 20) + index + 1;

    return {
      key: item.id,
      label: (
        <div className="flex justify-between items-center w-full gap-4">
          <strong>{`Bài ${assignmentOrder}: ${item.title || 'Bài tập chưa có tiêu đề'}`}</strong>
          <Space>
            {typeMeta && <Tag color={typeMeta.color}>{typeMeta.text}</Tag>}
            <Tag color={item.status === CommonStatus.ACTIVE ? 'green' : 'default'}>
              {item.status === CommonStatus.ACTIVE ? 'Đang hoạt động' : 'Ngừng hoạt động'}
            </Tag>
          </Space>
        </div>
      ),
      children: (
        <div className="flex flex-wrap justify-between items-center gap-3">
          <div className="text-sm text-gray-500">
            <div>
              Bắt đầu: {item.startTime ? new Date(item.startTime).toLocaleString('vi-VN') : '-'}
            </div>
            <div>
              Kết thúc: {item.endTime ? new Date(item.endTime).toLocaleString('vi-VN') : '-'}
            </div>
          </div>

          <Space>
            <Button type="text" icon={<EyeOutlined />} onClick={() => onView(item)}>
              Xem chi tiết
            </Button>
            <Button type="text" icon={<EditOutlined />} onClick={() => onEdit(item)}>
              Sửa
            </Button>
            <Button type="text" onClick={() => onEdit(item)}>
              Tùy chỉnh
            </Button>
            <Button type="text" danger icon={<DeleteOutlined />} onClick={() => onDelete(item.id)}>
              Xóa
            </Button>
          </Space>
        </div>
      ),
    };
  });
};
