import { Empty, Pagination } from 'antd';
import { CalendarOutlined } from '@ant-design/icons';
import { LessonGameCard } from './lesson-game-card';

export const LessonContent = ({
  lessons,
  classOwnerName,
  requestSnapshot,
  totalRow,
  onPageChange,
  isClassOwner,
  onStartMeeting,
  onJoinMeeting,
  onEdit,
  onDelete,
}: any) => {
  if (lessons.length === 0) {
    return (
      <div
        className="rounded-3xl p-12 text-center"
        style={{
          background: 'linear-gradient(180deg, #d1fae5 0%, #a7f3d0 50%)',
          border: '3px dashed #10b981',
        }}
      >
        <p className="text-4xl mb-4"><CalendarOutlined /></p>
        <p
          className="text-xl font-bold text-emerald-800 mb-2"
          style={{ fontFamily: "'Nunito', sans-serif" }}
        >
          Chưa có buổi học nào
        </p>
        <p className="text-emerald-700" style={{ fontFamily: "'Nunito', sans-serif" }}>
          Hãy chờ cô thầy lên lịch nhé!
        </p>
      </div>
    );
  }

  const startIndex =
    ((requestSnapshot?.pageIndex || 1) - 1) * (requestSnapshot?.pageSize || 20) + 1;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        {lessons.map((lesson: any, index: number) => (
          <LessonGameCard
            key={lesson.id}
            lesson={lesson}
            classOwnerName={classOwnerName}
            lessonOrder={startIndex + index}
            isClassOwner={isClassOwner}
            onStartMeeting={onStartMeeting}
            onJoinMeeting={onJoinMeeting}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>

      <div className="flex justify-center mt-6">
        <Pagination
          current={requestSnapshot?.pageIndex || 1}
          pageSize={requestSnapshot?.pageSize || 20}
          total={totalRow}
          showSizeChanger
          pageSizeOptions={['8', '12', '20', '24']}
          showTotal={(total, range) => (
            <span style={{ fontFamily: "'Nunito', sans-serif" }}>
              {range[0]}-{range[1]} / {total} buổi
            </span>
          )}
          onChange={onPageChange}
        />
      </div>
    </div>
  );
};
