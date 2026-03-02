import { useEffect, type FC } from 'react';
import { Form, Input, Modal, Select } from 'antd';
import { JoinType } from '@/lib/enums/class';

interface CreateClassModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (payload: any) => Promise<void> | void;
  mode?: 'create' | 'edit';
  initialValues?: Partial<any>;
}

export const CreateClassModal: FC<CreateClassModalProps> = ({
  open,
  onClose,
  onSubmit,
  mode = 'create',
  initialValues,
}) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (!open) {
      return;
    }

    if (mode === 'edit' && initialValues) {
      form.setFieldsValue(initialValues);
      return;
    }
  }, [open, mode, initialValues, form]);

  const handleOk = async () => {
    const values = await form.validateFields();
    await onSubmit(values);
    form.resetFields();
    onClose();
  };

  const onCancel = () => {
    form.resetFields();
    onClose();
  };

  return (
    <Modal
      title={mode === 'edit' ? 'Chỉnh sửa lớp học' : 'Tạo lớp học mới'}
      open={open}
      onOk={handleOk}
      onCancel={onCancel}
      okText={mode === 'edit' ? 'Lưu thay đổi' : 'Tạo lớp'}
      cancelText="Huỷ"
      width={480}
    >
      <Form form={form} layout="vertical" className="mt-4">
        <Form.Item
          name="className"
          label="Tên lớp học"
          rules={[{ required: true, message: 'Vui lòng nhập tên lớp học' }]}
        >
          <Input placeholder="Ví dụ: 10A2, Grammar B1…" />
        </Form.Item>

        <Form.Item
          name="joinType"
          label="Kiểu tham gia lớp học"
          rules={[
            {
              required: true,
              message: 'Vui lòng chọn kiểu tham gia lớp học',
            },
          ]}
          initialValue={JoinType.AUTO_APPROVE}
        >
          <Select
            placeholder="Chọn kiểu tham gia lớp học"
            options={[
              { value: JoinType.AUTO_APPROVE, label: 'Tự động duyệt' },
              { value: JoinType.REQUIRE_APPROVAL, label: 'Cần phê duyệt' },
            ]}
          />
        </Form.Item>

        <Form.Item name="description" label="Mô tả (tuỳ chọn)">
          <Input.TextArea rows={3} placeholder="Mô tả ngắn về lớp học…" />
        </Form.Item>
      </Form>
    </Modal>
  );
};
