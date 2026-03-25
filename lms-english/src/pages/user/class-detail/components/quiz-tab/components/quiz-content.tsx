import { Empty, Pagination } from 'antd';
import { PlayCircleOutlined } from '@ant-design/icons';
import { QuizGameCard } from './quiz-game-card';

export const QuizContent = ({
  quizSessions,
  requestSnapshot,
  completedSessionIds = new Set<string>(),
  canManage,
  onView,
  onEdit,
  onDelete,
  onJoin,
  onStart,
  onViewStats,
  onViewMyResults,
  onOpenLobby,
  totalRow,
  onPageChange,
}: any) => {
  if (quizSessions.length === 0) {
    return (
      <div
        className="rounded-3xl p-12 text-center"
        style={{
          background: 'linear-gradient(180deg, #fef3c7 0%, #fde68a 50%)',
          border: '3px dashed #f59e0b',
        }}
      >
        <p className="text-4xl mb-4"><PlayCircleOutlined /></p>
        <p
          className="text-xl font-bold text-amber-800 mb-2"
          style={{ fontFamily: "'Nunito', sans-serif" }}
        >
          Chưa có quiz nào
        </p>
        <p className="text-amber-700">Hãy chờ giáo viên tạo quiz nhé!</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        {quizSessions.map((item: any, index: number) => {
          const quizOrder =
            ((requestSnapshot?.pageIndex || 1) - 1) * (requestSnapshot?.pageSize || 20) +
            index +
            1;
          return (
            <QuizGameCard
              key={item.id}
              item={item}
              quizOrder={quizOrder}
              completedSessionIds={completedSessionIds}
              canManage={canManage}
              onView={onView}
              onEdit={onEdit}
              onDelete={onDelete}
              onJoin={onJoin}
              onStart={onStart}
              onViewStats={onViewStats}
              onViewMyResults={onViewMyResults}
              onOpenLobby={onOpenLobby}
            />
          );
        })}
      </div>

      {totalRow > (requestSnapshot?.pageSize || 20) && (
        <div className="flex justify-center mt-6">
          <Pagination
            current={requestSnapshot?.pageIndex || 1}
            pageSize={requestSnapshot?.pageSize || 20}
            total={totalRow}
            showSizeChanger
            pageSizeOptions={['8', '12', '20', '24']}
            showTotal={(total, range) => (
              <span style={{ fontFamily: "'Nunito', sans-serif" }}>
                {range[0]}-{range[1]} / {total} quiz
              </span>
            )}
            onChange={onPageChange}
          />
        </div>
      )}
    </div>
  );
};
