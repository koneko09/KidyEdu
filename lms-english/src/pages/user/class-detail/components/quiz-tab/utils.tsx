import { Button, Space, Tag } from 'antd';
import { DeleteOutlined, EditOutlined, EyeOutlined, LoginOutlined } from '@ant-design/icons';

import { QuizSessionStatus } from '@/lib/enums/status';
import { QuizSessionStartMode } from '@/lib/enums';

const STATUS_CONFIG: Record<number, { text: string; color: string }> = {
  [QuizSessionStatus.Scheduled]: { text: 'Đã lên lịch', color: 'default' },
  [QuizSessionStatus.Lobby]: { text: 'Phòng chờ', color: 'blue' },
  [QuizSessionStatus.Running]: { text: 'Đang chạy', color: 'green' },
  [QuizSessionStatus.Paused]: { text: 'Tạm dừng', color: 'orange' },
  [QuizSessionStatus.Ended]: { text: 'Đã kết thúc', color: 'default' },
  [QuizSessionStatus.Cancelled]: { text: 'Đã hủy', color: 'red' },
};

export const buildQuizCollapseItems = ({
  quizSessions,
  requestSnapshot,
  onView,
  onEdit,
  onDelete,
  onJoin,
}: any) => {
  return quizSessions.map((item: any, index: number) => {
    const quizOrder =
      ((requestSnapshot.pageIndex || 1) - 1) * (requestSnapshot.pageSize || 20) + index + 1;

    const statusInfo = STATUS_CONFIG[item.status as number];
    const isLobby = item.status === QuizSessionStatus.Lobby;

    return {
      key: item.id,
      label: (
        <div className="flex justify-between items-center w-full gap-4">
          <strong>{`Quiz ${quizOrder}: ${item.title || 'Quiz chưa có tiêu đề'}`}</strong>
          <Space>
            {statusInfo && <Tag color={statusInfo.color}>{statusInfo.text}</Tag>}
            {isLobby && (
              <Button
                type="primary"
                size="small"
                icon={<LoginOutlined />}
                onClick={(e) => {
                  e.stopPropagation();
                  onJoin?.(item);
                }}
              >
                Vào phòng
              </Button>
            )}
          </Space>
        </div>
      ),
      children: (
        <div className="flex flex-wrap justify-between items-center gap-3">
          <div className="text-sm text-gray-500 space-y-0.5">
            {item.startMode === QuizSessionStartMode.AUTO ? (
              <>
                {item.scheduledStartAt && (
                  <div>
                    🗓 Bắt đầu tự động: {new Date(item.scheduledStartAt).toLocaleString('vi-VN')}
                  </div>
                )}
                {item.lobbyOpenAt && (
                  <div>🚪 Mở phòng chờ: {new Date(item.lobbyOpenAt).toLocaleString('vi-VN')}</div>
                )}
                {item.joinCloseAt && (
                  <div>🔒 Đóng tham gia: {new Date(item.joinCloseAt).toLocaleString('vi-VN')}</div>
                )}
              </>
            ) : (
              <div>⚡ Bắt đầu thủ công (host bấm Start)</div>
            )}
            <div>
              ▶ Bắt đầu: {item.startedAt ? new Date(item.startedAt).toLocaleString('vi-VN') : '-'}
            </div>
            <div>
              ⏹ Kết thúc: {item.endedAt ? new Date(item.endedAt).toLocaleString('vi-VN') : '-'}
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
