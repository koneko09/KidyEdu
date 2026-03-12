import { useEffect } from 'react';
import { DatePicker, Form, Input, Modal, Select } from 'antd';
import dayjs from 'dayjs';

import { LessonType } from '@/lib/enums';
import { LESSON_TYPE_OPTIONS } from '../utils';

export const LessonFormModal = ({ form, open, editingLesson, onCancel, onSubmit }: any) => {
  const lessonType = Form.useWatch('type', form);

  useEffect(() => {
    if (!open) {
      return;
    }

    if (editingLesson) {
      form.setFieldsValue({
        title: editingLesson?.title,
        type: editingLesson?.type ?? LessonType.SCHEDULED,
        scheduledDate: editingLesson?.scheduledDate ? dayjs(editingLesson.scheduledDate) : dayjs(),
      });
      return;
    }

    form.resetFields();
    form.setFieldsValue({
      type: LessonType.INSTANT,
      scheduledDate: dayjs(),
    });
  }, [editingLesson, form, open]);

  return (
    <Modal
      title={editingLesson ? 'Sửa buổi học' : 'Thêm buổi học'}
      open={open}
      onCancel={onCancel}
      onOk={onSubmit}
      okText={editingLesson ? 'Cập nhật' : 'Tạo mới'}
      cancelText="Hủy"
      destroyOnClose
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="title"
          label="Tiêu đề"
          rules={[{ required: true, message: 'Vui lòng nhập tiêu đề' }]}
        >
          <Input placeholder="Nhập tiêu đề buổi học" />
        </Form.Item>

        <Form.Item
          name="type"
          label="Loại buổi học"
          rules={[{ required: true, message: 'Vui lòng chọn loại buổi học' }]}
        >
          <Select options={LESSON_TYPE_OPTIONS} />
        </Form.Item>

        {lessonType === LessonType.SCHEDULED && (
          <Form.Item
            name="scheduledDate"
            label="Ngày lên lịch"
            rules={[{ required: true, message: 'Vui lòng chọn ngày lên lịch' }]}
          >
            <DatePicker showTime className="w-full" format="DD/MM/YYYY HH:mm" />
          </Form.Item>
        )}
      </Form>
    </Modal>
  );
};
