import { Button, Space, Tag } from 'antd';
import {
  BarChartOutlined,
  DeleteOutlined,
  EditOutlined,
  EyeOutlined,
  LoginOutlined,
  PlayCircleOutlined,
  SolutionOutlined,
} from '@ant-design/icons';

import { QuizSessionStatus } from '@/lib/enums/status';
import { QuizSessionMode, QuizSessionStartMode } from '@/lib/enums';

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
  completedSessionIds = new Set<string>(),
  onView,
  onEdit,
  onDelete,
  onJoin,
  onStart,
  onViewStats,
  onViewMyResults,
  onOpenLobby,
  canManage,
}: any) => {
  return quizSessions.map((item: any, index: number) => {
    const quizOrder =
      ((requestSnapshot.pageIndex || 1) - 1) * (requestSnapshot.pageSize || 20) + index + 1;

    const statusInfo = STATUS_CONFIG[item.status as number];
    const isLobby = item.status === QuizSessionStatus.Lobby;
    const isScheduled = item.status === QuizSessionStatus.Scheduled;
    const isRunning = item.status === QuizSessionStatus.Running;
    const isEnded = item.status === QuizSessionStatus.Ended;
    const isPractice = item.mode === QuizSessionMode.PRACTICE;

    return {
      key: item.id,
      label: (
        <div className="flex justify-between items-center w-full gap-4">
          <strong>{`Quiz ${quizOrder}: ${item.title || 'Quiz chưa có tiêu đề'}`}</strong>
          <Space>
            {statusInfo && <Tag color={statusInfo.color}>{statusInfo.text}</Tag>}

            {/* Học sinh vào phòng khi lobby mở */}
            {isLobby && (
              <>
                {canManage && (
                  <Button
                    type="primary"
                    size="small"
                    icon={<PlayCircleOutlined />}
                    className="!bg-green-600 !border-green-600 hover:!bg-green-700"
                    onClick={(e) => {
                      e.stopPropagation();
                      onStart?.(item);
                    }}
                  >
                    Host
                  </Button>
                )}
                {!isPractice || !canManage ? (
                  <Button
                    size="small"
                    icon={<LoginOutlined />}
                    onClick={(e) => {
                      e.stopPropagation();
                      onJoin?.(item);
                    }}
                  >
                    {isPractice ? 'Làm bài' : 'Vào phòng'}
                  </Button>
                ) : null}
              </>
            )}

            {/* Học sinh vào phòng khi đang chạy (late join) */}
            {isRunning && (
              <>
                {!isPractice || !canManage ? (
                  <Button
                    type="primary"
                    size="small"
                    icon={<LoginOutlined />}
                    onClick={(e) => {
                      e.stopPropagation();
                      onJoin?.(item);
                    }}
                  >
                    Tham gia
                  </Button>
                ) : null}
              </>
            )}

            {/* Giáo viên bắt đầu quiz (mở lobby -> host page) */}
            {isScheduled && (
              <>
                {isPractice ? (
                  !canManage ? (
                    <Button
                      size="small"
                      icon={<LoginOutlined />}
                      onClick={(e) => {
                        e.stopPropagation();
                        onJoin?.(item);
                      }}
                    >
                      Làm bài
                    </Button>
                  ) : null
                ) : (
                  canManage && (
                    <Button
                      type="primary"
                      size="small"
                      icon={<PlayCircleOutlined />}
                      className="!bg-green-600 !border-green-600 hover:!bg-green-600 hover:!bg-green-700"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenLobby?.(item);
                      }}
                    >
                      Tạo phòng
                    </Button>
                  )
                )}
              </>
            )}

            {/* Quiz đã kết thúc: giáo viên xem thống kê, học sinh đã làm xong xem kết quả */}
            {isEnded &&
              (canManage ? (
                <Button
                  size="small"
                  icon={<BarChartOutlined />}
                  onClick={(e) => {
                    e.stopPropagation();
                    onViewStats?.(item);
                  }}
                >
                  Xem thống kê
                </Button>
              ) : (
                completedSessionIds?.has?.(String(item?.id)) && (
                  <Button
                    type="primary"
                    size="small"
                    icon={<SolutionOutlined />}
                    className="!bg-violet-600 !border-violet-600 hover:!bg-violet-700"
                    onClick={(e) => {
                      e.stopPropagation();
                      onViewMyResults?.(item);
                    }}
                  >
                    Xem kết quả
                  </Button>
                )
              ))}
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
                    Bắt đầu tự động: {new Date(item.scheduledStartAt).toLocaleString('vi-VN')}
                  </div>
                )}
                {item.lobbyOpenAt && (
                  <div>Mở phòng chờ: {new Date(item.lobbyOpenAt).toLocaleString('vi-VN')}</div>
                )}
                {item.joinCloseAt && (
                  <div>Đóng tham gia: {new Date(item.joinCloseAt).toLocaleString('vi-VN')}</div>
                )}
              </>
            ) : (
              <div>Bắt đầu thủ công (host bấm Start)</div>
            )}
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
            {canManage && onEdit && onDelete && (
              <>
                <Button type="text" icon={<EditOutlined />} onClick={() => onEdit(item)}>
                  Sửa
                </Button>
                <Button type="text" onClick={() => onEdit(item)}>
                  Tùy chỉnh
                </Button>
                <Button type="text" danger icon={<DeleteOutlined />} onClick={() => onDelete(item.id)}>
                  Xóa
                </Button>
              </>
            )}
          </Space>
        </div>
      ),
    };
  });
};
