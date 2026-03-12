import { Button, Space } from 'antd';

interface EditorHeaderProps {
  isView: boolean;
  isCreate: boolean;
  backUrl: string;
  onBack: (url: string) => void;
  onSave: () => void;
}

export const EditorHeader = ({ isView, isCreate, backUrl, onBack, onSave }: EditorHeaderProps) => (
  <div className="flex items-center justify-between">
    <h1 className="text-2xl font-bold">
      {isView
        ? 'Chi tiết câu hỏi trắc nghiệm'
        : isCreate
          ? 'Thêm mới câu hỏi trắc nghiệm'
          : 'Chỉnh sửa câu hỏi trắc nghiệm'}
    </h1>
    <Space>
      <Button onClick={() => onBack(backUrl)}>Quay lại</Button>
      {!isView && (
        <Button type="primary" onClick={onSave}>
          Lưu
        </Button>
      )}
    </Space>
  </div>
);
