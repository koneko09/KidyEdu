import { Form, Input } from 'antd';

interface AssignmentFormProps {
  form: any;
  isView: boolean;
}

export const AssignmentForm = ({ form, isView }: AssignmentFormProps) => {

  return (
    <Form form={form} layout="vertical" disabled={isView} initialValues={{}}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Form.Item
          name="title"
          label="Tiêu đề bài tập"
          rules={[{ required: true, message: 'Vui lòng nhập tiêu đề bài tập' }]}
          className="md:col-span-2"
        >
          <Input placeholder="Nhập tiêu đề bài tập" />
        </Form.Item>

        <Form.Item name="description" label="Mô tả (tuỳ chọn)" className="md:col-span-2">
          <Input.TextArea rows={2} placeholder="Mô tả ngắn về nội dung bài tập" />
        </Form.Item>
      </div>
    </Form>
  );
};

