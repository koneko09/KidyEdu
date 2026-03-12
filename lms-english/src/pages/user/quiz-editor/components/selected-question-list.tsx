import { Button, Empty, InputNumber, Space, Tag } from 'antd';
import { DifficultyLevelMeta, QuestionTypeMeta } from '../../questions/constant';

interface SelectedQuestionListProps {
  isView: boolean;
  selectedQuestions: any[];
  onRemove?: (question: any) => void;
  onUpdate?: (question: any) => void;
}

export const SelectedQuestionList = ({
  isView,
  selectedQuestions,
  onRemove,
  onUpdate,
}: SelectedQuestionListProps) => {
  if (selectedQuestions.length === 0) {
    return <Empty description="Chưa có câu hỏi nào được chọn" />;
  }

  return (
    <div className="space-y-2">
      {selectedQuestions.map((item: any, index: number) => {
        const typeMeta = item.type != null ? QuestionTypeMeta[item.type] : undefined;
        const difficultyMeta =
          item.difficulty != null ? DifficultyLevelMeta[item.difficulty] : undefined;

        return (
          <div
            key={item.questionId}
            className="border rounded-lg px-4 py-3 flex items-center justify-between gap-4"
          >
            {/* LEFT */}
            <div className="flex-1 min-w-0">
              <div className="font-medium truncate">
                {`#${index + 1} ${item.content || item.questionId}`}
              </div>

              <Space size={6}>
                {typeMeta && <Tag color={typeMeta.color}>{typeMeta.text}</Tag>}

                {difficultyMeta && <Tag color={difficultyMeta.color}>{difficultyMeta.text}</Tag>}
              </Space>
            </div>

            {/* RIGHT */}
            <div className="flex items-center gap-4 shrink-0">
              <div className="flex flex-col items-center">
                <span className="text-xs text-gray-500">Giới hạn (giây)</span>
                <InputNumber
                  min={5}
                  value={item.timeLimitSec ?? 20}
                  disabled={isView}
                  style={{ width: 90 }}
                  onChange={(val) =>
                    onUpdate?.({
                      ...item,
                      timeLimitSec: val ?? 20,
                    })
                  }
                />
              </div>

              <div className="flex flex-col items-center">
                <span className="text-xs text-gray-500">Điểm cơ bản</span>
                <InputNumber
                  min={0}
                  value={item.basePoint ?? 1000}
                  disabled={isView}
                  style={{ width: 100 }}
                  onChange={(val) =>
                    onUpdate?.({
                      ...item,
                      basePoint: val ?? 1000,
                    })
                  }
                />
              </div>

              {!isView && (
                <Button type="text" danger onClick={() => onRemove?.(item)}>
                  Bỏ chọn
                </Button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
