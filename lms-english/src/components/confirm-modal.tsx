import { Modal, Space } from 'antd';
import type { ReactNode } from 'react';
import { ExclamationCircleOutlined } from '@ant-design/icons';

export interface ConfirmModalProps {
  open: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  title?: string;
  content?: ReactNode;
  okText?: string;
  cancelText?: string;
  okButtonProps?: any;
  type?: 'info' | 'warning' | 'error' | 'success';
}

export const ConfirmModal = ({
  open,
  onConfirm,
  onCancel,
  title = 'Xác nhận',
  content,
  okText = 'Xác nhận',
  cancelText = 'Hủy',
  okButtonProps,
  type = 'warning',
}: ConfirmModalProps) => {
  const iconColorMap = {
    info: '#1890ff',
    warning: '#faad14',
    error: '#ff4d4f',
    success: '#52c41a',
  };

  return (
    <Modal
      title={
        <Space>
          <ExclamationCircleOutlined style={{ color: iconColorMap[type] }} />
          {title}
        </Space>
      }
      open={open}
      onOk={onConfirm}
      onCancel={onCancel}
      okText={okText}
      cancelText={cancelText}
      okButtonProps={okButtonProps}
    >
      {content}
    </Modal>
  );
};

export default ConfirmModal;
