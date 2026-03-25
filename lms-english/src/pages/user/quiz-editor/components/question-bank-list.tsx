import { useMemo, useState, useEffect } from 'react';
import { Checkbox, Collapse, Empty, Pagination, Space, Tag } from 'antd';
import { DownOutlined } from '@ant-design/icons';
import { FormSearch } from '@/components/form-search';
import { FilterType } from '@/lib/enums/filter';
import type { PaginationFilter } from '@/lib/types';
import { DifficultyLevelMeta, QuestionTypeMeta } from '@/pages/user/questions/constant';
import { groupQuestionsByDifficulty } from '@/pages/user/questions/utils';

interface QuestionBankListProps {
  isView: boolean;
  questions: any[];
  questionTotalRow: number;
  questionRequest: any;
  onSearch: (request: any) => void;
  onPageChange: (page: number, size: number) => void;
  selectedQuestionIds: string[];
  onToggleQuestion: (question: any, checked: boolean) => void;
}

export const QuestionBankList = ({
  isView,
  questions,
  questionTotalRow,
  questionRequest,
  onSearch,
  onPageChange,
  selectedQuestionIds,
  onToggleQuestion,
}: QuestionBankListProps) => {
  const grouped = useMemo(() => groupQuestionsByDifficulty(questions), [questions]);
  const groupKeys = useMemo(() => grouped.map((g) => String(g.difficulty)), [grouped]);
  const [activeGroupKeys, setActiveGroupKeys] = useState<string[]>(groupKeys);

  useEffect(() => {
    setActiveGroupKeys(grouped.map((g) => String(g.difficulty)));
  }, [grouped]);

  const baseStartIndex =
    ((questionRequest.pageIndex || 1) - 1) * (questionRequest.pageSize || 20) + 1;

  const groupItems = useMemo(() => {
    let currentStart = baseStartIndex;

    return grouped.map((group) => {
      const sectionKey = String(group.difficulty);
      const title = group.meta?.text || 'Khác';
      const color = group.meta?.color || 'default';
      const count = group.items.length;

      const questionRows = group.items.map((item: any, idx: number) => {
        const typeMeta = QuestionTypeMeta[item.type];
        const levelMeta = DifficultyLevelMeta[item.difficulty];
        const order = currentStart + idx;
        const checked = selectedQuestionIds.includes(item.id);

        return (
          <div
            key={item.id}
            className="border border-gray-200 rounded-lg px-4 py-3 mb-2 last:mb-0 bg-gray-50/50"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3 flex-1 min-w-0">
                <Checkbox
                  checked={checked}
                  disabled={isView}
                  onChange={(e) => onToggleQuestion(item, e.target.checked)}
                />
                <strong className="break-words">
                  {`Câu ${order}: ${item.content || 'Câu hỏi chưa có nội dung'}`}
                </strong>
              </div>
              <Space wrap className="shrink-0">
                {typeMeta && <Tag color={typeMeta.color}>{typeMeta.text}</Tag>}
                {levelMeta && <Tag color={levelMeta.color}>{levelMeta.text}</Tag>}
              </Space>
            </div>
          </div>
        );
      });

      currentStart += count;

      return {
        key: sectionKey,
        label: (
          <div className="flex items-center justify-between w-full pr-2">
            <div className="font-semibold text-gray-800">{title}</div>
            <div className="flex items-center gap-2">
              <Tag color={color}>Mức độ {title.toLowerCase()}</Tag>
              <span className="text-sm text-gray-500">{count} câu hỏi</span>
            </div>
          </div>
        ),
        children: <div className="space-y-0">{questionRows}</div>,
      };
    });
  }, [
    grouped,
    baseStartIndex,
    selectedQuestionIds,
    isView,
    onToggleQuestion,
  ]);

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
        <>
          <div className="flex items-center justify-end mb-3 gap-2">
            <button
              type="button"
              className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              onClick={() => setActiveGroupKeys(groupKeys)}
            >
              Mở rộng tất cả
            </button>
            <button
              type="button"
              className="text-sm text-gray-600 hover:text-gray-700 font-medium"
              onClick={() => setActiveGroupKeys([])}
            >
              Thu gọn tất cả
            </button>
          </div>

          <div className="rounded-xl border border-gray-100 bg-white overflow-hidden">
            <Collapse
              bordered={false}
              expandIcon={({ isActive }) => (
                <DownOutlined
                  className={`transition-transform duration-200 ${isActive ? 'rotate-180' : ''}`}
                />
              )}
              items={groupItems}
              activeKey={activeGroupKeys}
              onChange={(keys) => setActiveGroupKeys((keys as string[]) || [])}
            />
          </div>

          <div className="flex justify-end">
            <Pagination
              current={questionRequest.pageIndex}
              pageSize={questionRequest.pageSize}
              total={questionTotalRow}
              showSizeChanger
              pageSizeOptions={['20', '50', '100']}
              showTotal={(total, range) => `${range[0]}-${range[1]} của ${total} bản ghi`}
              onChange={onPageChange}
            />
          </div>
        </>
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
