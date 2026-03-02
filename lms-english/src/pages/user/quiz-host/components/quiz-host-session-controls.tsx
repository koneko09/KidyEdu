import { Button, Card, Space } from 'antd';

export function QuizHostSessionControls({
  session,
  loading,
  hostCanForceNext,
  autoAdvancePaused,
  questionAdvanceMode,
  startSession,
  nextQuestion,
  onApplyStartControl,
  updateAdvanceControl,
}: any) {
  return (
    <Card title="3. Điều khiển phiên" className="!rounded-2xl">
      <Space wrap>
        <Button type="primary" disabled={!session} onClick={startSession} loading={loading}>
          Start phiên
        </Button>
        <Button disabled={!session || !hostCanForceNext} onClick={nextQuestion} loading={loading}>
          Next câu
        </Button>
        <Button disabled={!session} onClick={onApplyStartControl} loading={loading}>
          Cập nhật Start control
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
