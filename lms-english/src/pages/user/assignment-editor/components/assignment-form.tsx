import { Checkbox, DatePicker, Form, Input, InputNumber, Select } from 'antd';

import { AssignmentType } from '@/lib/enums';
import { ASSIGNMENT_TYPE_OPTIONS } from '@/pages/user/class-detail/components/assignments-tab/constants';

interface AssignmentFormProps {
  form: any;
  isView: boolean;
  onValuesChange: (changedValues: Record<string, any>) => void;
}

export const AssignmentForm = ({ form, isView, onValuesChange }: AssignmentFormProps) => (
  <Form
    form={form}
    layout="vertical"
    disabled={isView}
    initialValues={{ type: AssignmentType.QUIZ }}
    onValuesChange={onValuesChange}
  >
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Form.Item
        name="title"
        label="Tiêu đề bài tập (hiển thị cho học viên)"
        rules={[{ required: true, message: 'Vui lòng nhập tiêu đề bài tập' }]}
      >
        <Input placeholder="Nhập tiêu đề bài tập" />
      </Form.Item>

      <Form.Item
        name="type"
        label="Loại bài tập được giao"
        rules={[{ required: true, message: 'Vui lòng chọn loại bài tập' }]}
      >
        <Select options={ASSIGNMENT_TYPE_OPTIONS} placeholder="Chọn loại bài tập" />
      </Form.Item>

      <Form.Item name="startTime" label="Thời gian bắt đầu làm bài">
        <DatePicker showTime className="w-full" format="DD/MM/YYYY HH:mm" />
      </Form.Item>

      <Form.Item name="endTime" label="Thời gian kết thúc nhận bài">
        <DatePicker showTime className="w-full" format="DD/MM/YYYY HH:mm" />
      </Form.Item>

      <Form.Item shouldUpdate={(prev, curr) => prev.allowRetry !== curr.allowRetry}>
        {({ getFieldValue }) => (
          <Form.Item
            name="maxAttempt"
            label="Số lần làm tối đa cho mỗi học viên"
            rules={
              getFieldValue('allowRetry')
                ? [{ required: true, message: 'Vui lòng nhập số lần làm tối đa' }]
                : []
            }
          >
            <InputNumber
              min={1}
              className="w-full"
              style={{ width: '100%' }}
              placeholder="Ví dụ: 3"
            />
          </Form.Item>
        )}
      </Form.Item>

      <Form.Item name="timeLimit" label="Giới hạn thời gian làm bài (giây)">
        <InputNumber
          min={1}
          className="w-full"
          style={{ width: '100%' }}
          placeholder="Ví dụ: 1800"
        />
      </Form.Item>
    </div>

    <div className="flex flex-col gap-2">
      <Form.Item name="shuffleQuestion" valuePropName="checked" className="!mb-0">
        <Checkbox>Xáo trộn thứ tự câu hỏi khi học viên bắt đầu làm bài</Checkbox>
      </Form.Item>

      <Form.Item name="shuffleAnswer" valuePropName="checked" className="!mb-0">
        <Checkbox>Xáo trộn thứ tự đáp án trong từng câu hỏi</Checkbox>
      </Form.Item>

      <Form.Item name="allowRetry" valuePropName="checked" className="!mb-0">
        <Checkbox>Cho phép học viên làm lại bài tập nhiều lần</Checkbox>
      </Form.Item>

      <Form.Item name="showAnswer" valuePropName="checked" className="!mb-0">
        <Checkbox>Hiển thị đáp án sau khi học viên hoàn thành bài tập</Checkbox>
      </Form.Item>
    </div>
  </Form>
);
