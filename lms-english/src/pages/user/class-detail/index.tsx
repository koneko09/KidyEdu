import { useCallback, useEffect, useMemo, useRef, useState, type FC } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { commonService, notificationService } from '@/api/service';
import { ENDPOINTS } from '@/api/endpoint';
import { useAuthStore } from '@/lib/store/auth';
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
  const currentUser = useAuthStore((state) => state.currentUser);
  const canManage =
    Boolean(
      classId &&
        Array.isArray(currentUser?.classOwnerIds) &&
        currentUser?.classOwnerIds?.some(
          (item: any) => String(item?.id ?? item?.classId ?? item) === String(classId)
        )
    ) || false;
  const [searchParams, setSearchParams] = useSearchParams();
  const tabFromQuery = searchParams.get('tab');
  const normalizedTab = tabFromQuery === 'grades' ? 'assignments' : tabFromQuery;
  const [activeTab, setActiveTab] = useState<ClassTabKey>(
    normalizedTab === 'quiz' ||
      normalizedTab === 'lessons' ||
      normalizedTab === 'stream' ||
      normalizedTab === 'requests' ||
      normalizedTab === 'people' ||
      normalizedTab === 'assignments'
      ? normalizedTab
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

  // Nếu học sinh vào tab "Đơn yêu cầu" (qua URL), chuyển về Bảng tin
  useEffect(() => {
    if (!canManage && activeTab === 'requests') {
      setActiveTab('stream');
    }
  }, [canManage, activeTab]);

  const lessonEndedShownRef = useRef(false);
  useEffect(() => {
    if (lessonEndedShownRef.current) return;
    if (searchParams.get('lessonEnded') === '1') {
      lessonEndedShownRef.current = true;
      notificationService.info('Buổi học đã kết thúc.');
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        next.delete('lessonEnded');
        return next;
      }, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  const tabItems = useMemo(() => {
    const all: { key: ClassTabKey; label: string }[] = [
      { key: 'stream', label: 'Bảng tin' },
      { key: 'quiz', label: 'Quiz' },
      { key: 'lessons', label: 'Buổi học' },
      ...(canManage ? [{ key: 'requests' as ClassTabKey, label: 'Đơn yêu cầu' }] : []),
      { key: 'people', label: 'Mọi người' },
      { key: 'assignments', label: 'Bài tập' },
    ];
    return all;
  }, [canManage]);

  const renderActiveTabContent = () => {
    switch (activeTab) {
      case 'stream':
        return <StreamTab classroom={classroom} onClassroomUpdate={fetchData} />;

      case 'quiz':
        return <QuizTab classId={classId} classroom={classroom} />;

      case 'lessons':
        return <LessonTab classId={classId} classroom={classroom} />;

      case 'people':
        return (
          <PeopleTab
            classId={classId}
            classOwnerId={classroom?.ownerId ?? classroom?.OwnerId}
          />
        );

      case 'requests':
        return <RequestsTab classId={classId} />;

      case 'assignments':
        return <GradesTab classId={classId} />;

      default:
        return null;
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] pb-8" style={{ background: 'linear-gradient(180deg, #fefce8 0%, #fef9c3 30%, #fef3c7 100%)' }}>
      <div className="space-y-4">
        <div
          className="overflow-hidden rounded-b-3xl mx-2 md:mx-4 shadow-xl"
          style={{
            background: 'linear-gradient(180deg, #ffffff 0%, #faf5ff 100%)',
            boxShadow: '0 4px 30px rgba(139, 92, 246, 0.1)',
          }}
        >
          <ClassDetailTabs items={tabItems} activeKey={activeTab} onChange={setActiveTab} />

          <div className="p-5 md:p-8 space-y-6">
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
