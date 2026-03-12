import { QuizSessionMode, QuizSessionStartMode } from '@/lib/enums';
import { Checkbox, DatePicker, Form, Input, Select } from 'antd';

const QUIZ_MODE_OPTIONS = [
  { value: QuizSessionMode.LIVE, label: 'Trực tiếp (Live)' },
  { value: QuizSessionMode.PRACTICE, label: 'Tự luyện (Practice)' },
];

const START_MODE_OPTIONS = [
  { value: QuizSessionStartMode.MANUAL, label: 'Thủ công (host bấm Start)' },
  { value: QuizSessionStartMode.AUTO, label: 'Tự động theo lịch' },
];

interface QuizFormProps {
  form: any;
  isView: boolean;
}

export const QuizForm = ({ form, isView }: QuizFormProps) => {
  const startMode = Form.useWatch('startMode', form);

  return (
    <Form
      form={form}
      layout="vertical"
      disabled={isView}
      initialValues={{
        mode: 0,
        startMode: 0,
        allowLateJoin: false,
      }}
    >
      {/* ── Thông tin cơ bản ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Form.Item
          name="title"
          label="Tiêu đề quiz"
          rules={[{ required: true, message: 'Vui lòng nhập tiêu đề quiz' }]}
          className="md:col-span-2"
        >
          <Input placeholder="Nhập tiêu đề quiz" />
        </Form.Item>

        <Form.Item name="description" label="Mô tả (tuỳ chọn)" className="md:col-span-2">
          <Input.TextArea rows={2} placeholder="Mô tả ngắn về nội dung quiz" />
        </Form.Item>

        <Form.Item name="mode" label="Chế độ phòng">
          <Select options={QUIZ_MODE_OPTIONS} placeholder="Chọn chế độ" />
        </Form.Item>

        <Form.Item name="startMode" label="Cách bắt đầu">
          <Select options={START_MODE_OPTIONS} placeholder="Chọn cách bắt đầu" />
        </Form.Item>

        {startMode === QuizSessionStartMode.AUTO && (
          <Form.Item
            name="scheduledStartAt"
            label="Thời điểm bắt đầu tự động"
            rules={[{ required: true, message: 'Vui lòng chọn thời gian' }]}
            className="md:col-span-2"
          >
            <DatePicker
              showTime
              format="DD/MM/YYYY HH:mm"
              placeholder="Chọn ngày giờ"
              className="w-full"
            />
          </Form.Item>
        )}
      </div>

      <Form.Item name="allowLateJoin" valuePropName="checked" className="!mb-0 mt-2">
        <Checkbox>Cho phép học viên vào phòng sau khi quiz đã bắt đầu</Checkbox>
      </Form.Item>
    </Form>
  );
};
