import { useState } from 'react';
import { Form, message } from 'antd';

export const useUserProfile = () => {
  const [form] = Form.useForm();
  const [isEditing, setIsEditing] = useState(false);

  const onFinish = (values: any) => {
    console.log('Profile updated:', values);
    message.success('Hồ sơ của bạn đã được cập nhật thành công!');
    setIsEditing(false);
  };

  return {
    form,
    isEditing,
    setIsEditing,
    onFinish,
  };
};
