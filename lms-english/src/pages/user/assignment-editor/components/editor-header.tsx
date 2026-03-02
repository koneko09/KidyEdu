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
      {isView ? 'Chi tiết bài tập' : isCreate ? 'Thêm mới bài tập' : 'Chỉnh sửa bài tập'}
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
