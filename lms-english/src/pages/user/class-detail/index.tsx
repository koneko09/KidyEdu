import { useCallback, useEffect, useMemo, useState, type FC } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { commonService, notificationService } from '@/api/service';
import { ENDPOINTS } from '@/api/endpoint';
import { ClassDetailTabs, type ClassTabKey } from './components/class-detail-tabs';
import { ClassDetailBanner } from './components/class-detail-banner';
import { StreamTab } from './components/stream-tab/index';
import { QuizTab } from './components/quiz-tab/index';
import { LessonTab } from './components/lesson-tab';
import { PeopleTab } from './components/people-tab/index';
import { GradesTab } from './components/grades-tab';
import { RequestsTab } from './components/requests-tab/index';

export const UserClassDetailPage: FC = () => {
  const { classId } = useParams();
  const [searchParams] = useSearchParams();
  const tabFromQuery = searchParams.get('tab') as ClassTabKey | null;
  const [activeTab, setActiveTab] = useState<ClassTabKey>(
    tabFromQuery === 'quiz' ||
      tabFromQuery === 'lessons' ||
      tabFromQuery === 'stream' ||
      tabFromQuery === 'requests' ||
      tabFromQuery === 'people' ||
      tabFromQuery === 'grades'
      ? tabFromQuery
      : 'stream'
  );
  const [classroom, setClassroom] = useState<any | null>(null);

  const fetchData = useCallback(async () => {
    if (!classId) {
      notificationService.error('Không tìm thấy lớp học.');
      return;
    }

    try {
      const classResponse = await commonService.getById(ENDPOINTS.API_CLASS, classId);

      const classData = classResponse.data?.data || classResponse.data;

      setClassroom(classData);
    } catch (error: any) {
      notificationService.error(
        error?.response?.data?.message || 'Không tải được chi tiết lớp học.'
      );
    }
  }, [classId]);

  useEffect(() => {
    (async () => {
      await fetchData();
    })();
  }, [fetchData]);

  const tabItems = useMemo(
    () => [
      {
        key: 'stream' as ClassTabKey,
        label: 'Bảng tin',
      },
      {
        key: 'quiz' as ClassTabKey,
        label: 'Quiz',
      },
      {
        key: 'lessons' as ClassTabKey,
        label: 'Buổi học',
      },
      {
        key: 'requests' as ClassTabKey,
        label: 'Đơn yêu cầu',
      },
      {
        key: 'people' as ClassTabKey,
        label: 'Mọi người',
      },
      {
        key: 'grades' as ClassTabKey,
        label: 'Điểm',
      },
    ],
    []
  );

  const renderActiveTabContent = () => {
    switch (activeTab) {
      case 'stream':
        return <StreamTab classroom={classroom} onClassroomUpdate={fetchData} />;

      case 'quiz':
        return <QuizTab classId={classId} />;

      case 'lessons':
        return <LessonTab classId={classId} />;

      case 'people':
        return <PeopleTab classId={classId} />;

      case 'requests':
        return <RequestsTab classId={classId} />;

      case 'grades':
        return <GradesTab />;

      default:
        return null;
    }
  };

  return (
    <div className=" pb-6">
      <div className="space-y-4">
        <div className="bg-white  overflow-hidden">
          <ClassDetailTabs items={tabItems} activeKey={activeTab} onChange={setActiveTab} />

          <div className="p-5 space-y-6">
            <div className="max-w-[62.5rem] mx-auto w-full space-y-6">
              {activeTab === 'stream' && <ClassDetailBanner classroom={classroom} />}
              {renderActiveTabContent()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserClassDetailPage;
