import { Button, Empty } from 'antd';

export const SelectedQuestionList = ({ isView, selectedQuestions, onRemove }: any) => {
  if (selectedQuestions.length === 0) {
    return <Empty description="Chưa có câu hỏi nào được chọn" />;
  }

  return (
    <div className="space-y-2">
      {selectedQuestions.map((item: any, index: number) => (
        <div
          key={item.id}
          className="border rounded-lg px-4 py-2 flex items-center justify-between gap-3"
        >
          <div>{`#${index + 1} ${item.content || item.id}`}</div>
          {!isView && (
            <Button type="text" danger onClick={() => onRemove(item)}>
              Bỏ chọn
            </Button>
          )}
        </div>
      ))}
    </div>
  );
};
