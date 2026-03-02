import { Button, Space, Tag, type CollapseProps } from 'antd';
import { DifficultyLevelMeta, QuestionTypeMeta } from './constant';
import { DeleteOutlined, EditOutlined, EyeOutlined } from '@ant-design/icons';

export const buildQuestionCollapseItems = (
  questions: any[],
  pageIndex: number,
  pageSize: number,
  onView: (record: any) => void,
  onEdit: (record: any) => void,
  onDelete: (id: string) => void
): CollapseProps['items'] => {
  const startIndex = (pageIndex - 1) * pageSize + 1;

  return questions.map((item, index) => {
    const typeMeta = QuestionTypeMeta[item.type];
    const levelMeta = DifficultyLevelMeta[item.difficulty];
    const questionOrder = startIndex + index;

    return {
      key: item.id,
      label: (
        <div className="flex justify-between items-center w-full">
          <div className="flex gap-3 items-center">
            <strong>{`Câu ${questionOrder}: ${item.content || 'Câu hỏi chưa có nội dung'}`}</strong>
          </div>

          <div className="flex gap-2">
            {typeMeta && <Tag color={typeMeta.color}>Câu hỏi {typeMeta.text.toLowerCase()}</Tag>}

            {levelMeta && <Tag color={levelMeta.color}>Mức độ {levelMeta.text.toLowerCase()}</Tag>}
          </div>
        </div>
      ),
      children: (
        <div className="flex flex-wrap justify-end items-center gap-3">
          <Space>
            <Button type="text" icon={<EyeOutlined />} onClick={() => onView(item)}>
              Xem chi tiết
            </Button>
            <Button type="text" icon={<EditOutlined />} onClick={() => onEdit(item)}>
              Sửa
            </Button>
            <Button type="text" danger icon={<DeleteOutlined />} onClick={() => onDelete(item.id)}>
              Xóa
            </Button>
          </Space>
        </div>
      ),
    };
  });
};

export const ensureSingleTypeAnswers = (answers: any[]) => {
  let hasCorrect = false;

  return (answers || []).map((answer: any) => {
    if (answer?.isCorrect && !hasCorrect) {
      hasCorrect = true;
      return {
        content: answer?.content || '',
        isCorrect: true,
      };
    }

    return {
      content: answer?.content || '',
      isCorrect: false,
    };
  });
};

export const ensureTrueFalseAnswers = (answers: any[]) => {
  const first = answers?.[0];
  const second = answers?.[1];

  return [
    {
      content: first?.content || 'True',
      isCorrect: true,
    },
    {
      content: second?.content || 'False',
      isCorrect: false,
    },
  ];
};
