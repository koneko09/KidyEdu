import { Collapse, Empty, Pagination } from 'antd';

export const QuizContent = ({
  quizSessions,
  collapseItems,
  requestSnapshot,
  totalRow,
  onPageChange,
}: any) => {
  if (quizSessions.length === 0) {
    return <Empty description="Chưa có quiz" />;
  }

  return (
    <div>
      <Collapse items={collapseItems} />
      <div className="flex justify-end mt-4">
        <Pagination
          current={requestSnapshot.pageIndex || 1}
          pageSize={requestSnapshot.pageSize || 20}
          total={totalRow}
          showSizeChanger
          pageSizeOptions={['10', '20', '50', '100']}
          showTotal={(total, range) => `${range[0]}-${range[1]} của ${total} bản ghi`}
          onChange={onPageChange}
        />
      </div>
    </div>
  );
};
