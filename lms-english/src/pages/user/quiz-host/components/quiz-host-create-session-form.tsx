import { Button, Card, DatePicker, Form, Input, Select, Switch } from 'antd';

import {
  ADVANCE_MODE_OPTIONS,
  QUIZ_HOST_INITIAL_VALUES,
  SESSION_MODE_OPTIONS,
  START_MODE_OPTIONS,
} from '../constants';

export function QuizHostCreateSessionForm({
  form,
  startMode,
  loading,
  createSession,
  setStartMode,
  setQuestionAdvanceMode,
  setHostCanForceNext,
}: any) {
  return (
    <Card title="1. Tạo phòng quiz" className="!rounded-2xl">
      <Form form={form} layout="vertical" initialValues={QUIZ_HOST_INITIAL_VALUES}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Form.Item
            name="assignmentId"
            label="Assignment ID"
            rules={[{ required: true, message: 'Vui lòng nhập Assignment ID' }]}
          >
            <Input placeholder="Nhập AssignmentId" />
          </Form.Item>

          <Form.Item name="timePerQuestionSec" label="Giây mỗi câu">
            <Input type="number" min={5} />
          </Form.Item>

          <Form.Item name="mode" label="Phiên">
            <Select options={SESSION_MODE_OPTIONS} />
          </Form.Item>

          <Form.Item name="allowLateJoin" label="Cho phép vào muộn" valuePropName="checked">
            <Switch />
          </Form.Item>

          <Form.Item name="startMode" label="Cách bắt đầu">
            <Select onChange={(value) => setStartMode(value)} options={START_MODE_OPTIONS} />
          </Form.Item>

          {startMode === 1 && (
            <Form.Item name="scheduledStartAt" label="Thời điểm tự động bắt đầu">
              <DatePicker showTime className="w-full" format="DD/MM/YYYY HH:mm" />
            </Form.Item>
          )}

          <Form.Item name="questionAdvanceMode" label="Cách chuyển câu">
            <Select
              onChange={(value) => setQuestionAdvanceMode(value)}
              options={ADVANCE_MODE_OPTIONS}
            />
          </Form.Item>

          <Form.Item name="hostCanForceNext" label="Host có thể bấm Next" valuePropName="checked">
            <Switch onChange={(checked) => setHostCanForceNext(checked)} />
          </Form.Item>
        </div>

        <Button type="primary" loading={loading} onClick={createSession}>
          Tạo phòng
        </Button>
      </Form>
    </Card>
  );
}
