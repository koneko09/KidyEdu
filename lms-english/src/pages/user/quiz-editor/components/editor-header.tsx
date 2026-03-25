import { Button, Space } from 'antd';

interface EditorHeaderProps {
  isView: boolean;
  isCreate: boolean;
  entityName?: string;
  backUrl: string;
  onBack: (url: string) => void;
  onSave: () => void;
}

export const EditorHeader = ({
  isView,
  isCreate,
  entityName = 'quiz',
  backUrl,
  onBack,
  onSave,
}: EditorHeaderProps) => (
  <div className="flex items-center justify-between">
    <h1 className="text-2xl font-bold">
      {isView
        ? `Chi tiết ${entityName}`
        : isCreate
          ? `Tạo ${entityName} mới`
          : `Chỉnh sửa ${entityName}`}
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
