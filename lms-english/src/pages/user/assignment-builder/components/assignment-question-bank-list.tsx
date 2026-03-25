import { Checkbox, Empty, Pagination, Space, Tag } from 'antd';
import { FormSearch } from '@/components/form-search';
import { FilterType } from '@/lib/enums/filter';
import type { PaginationFilter } from '@/lib/types';
import { DifficultyLevelMeta, QuestionTypeMeta } from '@/pages/user/questions/constant';

interface AssignmentQuestionBankListProps {
  isView: boolean;
  questions: any[];
  questionTotalRow: number;
  questionRequest: any;
  onSearch: (request: any) => void;
  onPageChange: (page: number, size: number) => void;
  selectedQuestionIds: string[];
  onToggleQuestion: (question: any, checked: boolean) => void;
}

export const AssignmentQuestionBankList = ({
  isView,
  questions,
  questionTotalRow,
  questionRequest,
  onSearch,
  onPageChange,
  selectedQuestionIds,
  onToggleQuestion,
}: AssignmentQuestionBankListProps) => {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <FormSearch
          filters={searchFilters}
          onSearch={onSearch}
          initialValues={{
            pageIndex: questionRequest.pageIndex,
            pageSize: questionRequest.pageSize,
          }}
          debounceMs={250}
        />
      </div>

      {questions.length === 0 ? (
        <Empty description="Không có câu hỏi phù hợp" />
      ) : (
        <div className="space-y-3">
          {questions.map((item: any, index: number) => {
            const typeMeta = QuestionTypeMeta[item.type];
            const levelMeta = DifficultyLevelMeta[item.difficulty];
            const order =
              ((questionRequest.pageIndex || 1) - 1) * (questionRequest.pageSize || 20) + index + 1;
            const checked = selectedQuestionIds.includes(item.id);

            return (
              <div key={item.id} className="border border-gray-300 rounded-lg px-4 py-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <Checkbox
                      checked={checked}
                      disabled={isView}
                      onChange={(event: any) => onToggleQuestion(item, event.target.checked)}
                    />
                    <strong>{`Câu ${order}: ${item.content || 'Câu hỏi chưa có nội dung'}`}</strong>
                  </div>

                  <Space>
                    {typeMeta && <Tag color={typeMeta.color}>{typeMeta.text}</Tag>}
                    {levelMeta && <Tag color={levelMeta.color}>{levelMeta.text}</Tag>}
                  </Space>
                </div>
              </div>
            );
          })}

          <div className="flex justify-end">
            <Pagination
              current={questionRequest.pageIndex}
              pageSize={questionRequest.pageSize}
              total={questionTotalRow}
              showSizeChanger
              pageSizeOptions={['20', '50', '100']}
              onChange={onPageChange}
            />
          </div>
        </div>
      )}
    </div>
  );
};

const searchFilters: PaginationFilter[] = [
  {
    filterFields: ['Content'],
    condition: '==',
    filterType: FilterType.INPUT,
    title: 'Tìm kiếm',
    placeholder: 'Tìm kiếm nội dung câu hỏi...',
    className: 'max-w-[420px] min-w-[300px]',
  },
];

