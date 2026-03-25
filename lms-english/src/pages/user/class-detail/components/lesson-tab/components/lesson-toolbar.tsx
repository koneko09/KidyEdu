import { Button } from 'antd';
import { PlusOutlined } from '@ant-design/icons';

export const LessonToolbar = ({ onCreate, isClassOwner }: { onCreate?: () => void; isClassOwner?: boolean }) => {
  if (!isClassOwner) {
    return null;
  }

  return (
    <div className="flex justify-end">
      <Button
        icon={<PlusOutlined />}
        type="primary"
        onClick={onCreate}
        className="rounded-xl font-semibold !px-5"
        style={{
          fontFamily: "'Fredoka', sans-serif",
          background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
          border: 'none',
        }}
      >
        Thêm buổi học
      </Button>
    </div>
  );
};
