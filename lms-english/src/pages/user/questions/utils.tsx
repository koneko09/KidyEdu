import { Button, Space, Tag, type CollapseProps } from 'antd';
import { DifficultyLevelMeta, QuestionTypeMeta } from './constant';
import { DeleteOutlined, EditOutlined, EyeOutlined } from '@ant-design/icons';
import { DifficultyLevel } from '@/lib/enums';

const DIFFICULTY_GROUP_ORDER = [
  DifficultyLevel.BEGINNER,
  DifficultyLevel.INTERMEDIATE,
  DifficultyLevel.ADVANCED,
] as const;

/** Nhãn nguồn: câu của tôi / công khai / ngân hàng quản trị (admin, không công khai). */
export function getQuestionSourceMeta(item: any, currentUserId?: string) {
  const createdBy = item?.createdBy ?? item?.CreatedBy;
  const isPublic = Boolean(item?.isPublic ?? item?.IsPublic);
  const mine =
    currentUserId != null && createdBy != null && String(createdBy) === String(currentUserId);
  if (mine) {
    return { label: 'Của bạn', color: 'blue' as const };
  }
  if (isPublic) {
    return { label: 'Công khai', color: 'green' as const };
  }
  return { label: 'Ngân hàng quản trị', color: 'purple' as const };
}

export const buildQuestionCollapseItems = (
  questions: any[],
  startIndex: number,
  onView: (record: any) => void,
  onEdit: (record: any) => void,
  onDelete: (id: string) => void,
  currentUserId?: string
): CollapseProps['items'] => {
  return questions.map((item, index) => {
    const typeMeta = QuestionTypeMeta[item.type];
    const levelMeta = DifficultyLevelMeta[item.difficulty];
    const questionOrder = startIndex + index;
    const sourceMeta = getQuestionSourceMeta(item, currentUserId);
    const isOwner =
      currentUserId != null &&
      (item?.createdBy ?? item?.CreatedBy) != null &&
      String(item.createdBy ?? item.CreatedBy) === String(currentUserId);

    return {
      key: item.id,
      label: (
        <div className="flex justify-between items-center w-full gap-2">
          <div className="flex gap-3 items-center min-w-0">
            <strong className="truncate">{`Câu ${questionOrder}: ${item.content || 'Câu hỏi chưa có nội dung'}`}</strong>
          </div>

          <div className="flex flex-wrap gap-2 justify-end shrink-0">
            <Tag color={sourceMeta.color}>{sourceMeta.label}</Tag>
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
            {isOwner && (
              <>
                <Button type="text" icon={<EditOutlined />} onClick={() => onEdit(item)}>
                  Sửa
                </Button>
                <Button type="text" danger icon={<DeleteOutlined />} onClick={() => onDelete(item.id)}>
                  Xóa
                </Button>
              </>
            )}
          </Space>
        </div>
      ),
    };
  });
};

export const groupQuestionsByDifficulty = (questions: any[]) => {
  const groups = new Map<string, any[]>();

  for (const question of questions || []) {
    // difficulty = 0 (Cơ bản) là giá trị hợp lệ, không được coi là "unknown".
    const rawDifficulty = question?.difficulty ?? question?.Difficulty;
    const key = rawDifficulty == null ? 'unknown' : String(rawDifficulty);
    if (!groups.has(key)) {
      groups.set(key, []);
    }
    groups.get(key)?.push(question);
  }

  const orderedKeys = [
    ...DIFFICULTY_GROUP_ORDER.map(String).filter((key) => groups.has(key)),
    ...Array.from(groups.keys()).filter((key) => !DIFFICULTY_GROUP_ORDER.map(String).includes(key)),
  ];

  return orderedKeys.map((key) => ({
    difficulty: key,
    meta: DifficultyLevelMeta[key] || { text: 'Khác', color: 'default' },
    items: groups.get(key) || [],
  }));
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
