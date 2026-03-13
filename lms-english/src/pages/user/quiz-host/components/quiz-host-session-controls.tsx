import { Button, Card, Space, Tag } from 'antd';

import { QuizSessionStatus } from '@/lib/enums/status';

const STATUS_LABEL: Record<number, { text: string; color: string }> = {
  [QuizSessionStatus.Scheduled]: { text: 'Đã lên lịch', color: 'default' },
  [QuizSessionStatus.Lobby]: { text: 'Phòng chờ', color: 'blue' },
  [QuizSessionStatus.Running]: { text: 'Đang chạy', color: 'green' },
  [QuizSessionStatus.Paused]: { text: 'Tạm dừng', color: 'orange' },
  [QuizSessionStatus.Ended]: { text: 'Đã kết thúc', color: 'red' },
  [QuizSessionStatus.Cancelled]: { text: 'Đã hủy', color: 'default' },
};

export function QuizHostSessionControls({
  session,
  loading,
  hostCanForceNext,
  autoAdvancePaused,
  questionAdvanceMode,
  startSession,
  nextQuestion,
  updateAdvanceControl,
}: any) {
  const status: number | undefined = session?.status;
  const statusInfo = status !== undefined ? STATUS_LABEL[status] : undefined;
  const canStart =
    !!session &&
    status !== undefined &&
    status !== QuizSessionStatus.Running &&
    status !== QuizSessionStatus.Ended &&
    status !== QuizSessionStatus.Cancelled;

  return (
    <Card
      title={
        <Space>
          <span>3. Điều khiển phiên</span>
          {statusInfo && <Tag color={statusInfo.color}>{statusInfo.text}</Tag>}
          {status === QuizSessionStatus.Lobby && session?.scheduledStartAt && (
            <span className="text-sm text-gray-500">
              Bắt đầu lúc: {new Date(session.scheduledStartAt).toLocaleString('vi-VN')}
            </span>
          )}
        </Space>
      }
      className="!rounded-2xl"
    >
      <Space wrap>
        <Button type="primary" disabled={!canStart} onClick={startSession} loading={loading}>
          Start phiên
        </Button>
        <Button disabled={!session || !hostCanForceNext} onClick={nextQuestion} loading={loading}>
          Next câu
        </Button>
        <Button
          disabled={!session}
          onClick={() =>
            updateAdvanceControl(questionAdvanceMode, hostCanForceNext, !autoAdvancePaused)
          }
          loading={loading}
        >
          {autoAdvancePaused ? 'Bật lại auto-next' : 'Tạm dừng auto-next'}
        </Button>
      </Space>
    </Card>
  );
}
