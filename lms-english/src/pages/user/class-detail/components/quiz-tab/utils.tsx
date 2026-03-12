import { Button, Space, Tag } from 'antd';
import { DeleteOutlined, EditOutlined, EyeOutlined } from '@ant-design/icons';

export const buildQuizCollapseItems = ({
  quizSessions,
  requestSnapshot,
  onView,
  onEdit,
  onDelete,
}: any) => {
  return quizSessions.map((item: any, index: number) => {
    const quizOrder =
      ((requestSnapshot.pageIndex || 1) - 1) * (requestSnapshot.pageSize || 20) + index + 1;

    return {
      key: item.id,
      label: (
        <div className="flex justify-between items-center w-full gap-4">
          <strong>{`Quiz ${quizOrder}: ${item.title || 'Quiz chưa có tiêu đề'}`}</strong>
          <Space>
            {item.status && (
              <Tag
                color={
                  item.status === 'Running' ? 'blue' : item.status === 'Ended' ? 'default' : 'green'
                }
              >
                {item.status === 'Waiting'
                  ? 'Đang chờ'
                  : item.status === 'Running'
                    ? 'Đang chạy'
                    : item.status === 'Ended'
                      ? 'Kết thúc'
                      : item.status}
              </Tag>
            )}
          </Space>
        </div>
      ),
      children: (
        <div className="flex flex-wrap justify-between items-center gap-3">
          <div className="text-sm text-gray-500">
            <div>
              Bắt đầu: {item.startedAt ? new Date(item.startedAt).toLocaleString('vi-VN') : '-'}
            </div>
            <div>
              Kết thúc: {item.endedAt ? new Date(item.endedAt).toLocaleString('vi-VN') : '-'}
            </div>
            <div>Tổng câu hỏi: {item.totalQuestions ?? '-'}</div>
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
