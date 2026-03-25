import { Button, Space } from 'antd';

interface AssignmentHeaderProps {
  isView: boolean;
  isCreate: boolean;
  backUrl: string;
  onBack: (url: string) => void;
  onSave: () => void;
}

export const AssignmentHeader = ({
  isView,
  isCreate,
  backUrl,
  onBack,
  onSave,
}: AssignmentHeaderProps) => (
  <div className="flex items-center justify-between">
    <h1 className="text-2xl font-bold">
      {isView ? 'Chi tiết bài tập' : isCreate ? 'Tạo bài tập mới' : 'Chỉnh sửa bài tập'}
    </h1>
    <Space>
      <Button onClick={() => onBack(backUrl)}>Quay lại</Button>
      {!isView && (
        <Button type="primary" onClick={onSave}>
          Lưu bài tập
        </Button>
      )}
    </Space>
  </div>
);

