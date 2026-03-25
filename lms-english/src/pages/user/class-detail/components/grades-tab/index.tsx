import { useCallback, useEffect, useMemo, useState, type FC } from 'react';
import { Button, Empty, Modal, Pagination, Spin } from 'antd';
import { FileTextOutlined, PlusOutlined, TrophyOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/lib/store/auth';
import { commonService, notificationService } from '@/api/service';
import { realtimeQuizService } from '@/api/service/realtime-quiz';
import { ENDPOINTS } from '@/api/endpoint';
import { FilterOperator, FilterType } from '@/lib/enums/filter';
import { QuizSessionStatus } from '@/lib/enums/status';
import { AssignmentGameCard } from './assignment-game-card';

interface GradesTabProps {
  classId?: string;
}
const ASSIGNMENT_MARKER = '[ASSIGNMENT]';
const PAGE_SIZE = 6;

export const GradesTab: FC<GradesTabProps> = ({ classId }) => {
  const navigate = useNavigate();
  const currentUser = useAuthStore((state) => state.currentUser);
  const [loading, setLoading] = useState(false);
  const [assigningId, setAssigningId] = useState<string | null>(null);
  const [assignments, setAssignments] = useState<any[]>([]);
  const [completedSessionIds, setCompletedSessionIds] = useState<Set<string>>(new Set());
  const [page, setPage] = useState(1);

  const canManage =
    Boolean(
      classId &&
        Array.isArray(currentUser?.classOwnerIds) &&
        currentUser?.classOwnerIds?.some(
          (item: any) => String(item?.id ?? item?.classId ?? item) === String(classId)
        )
    ) || false;

  const loadAssignments = useCallback(async () => {
    if (!classId) return;
    try {
      setLoading(true);
      const classFilter: any = {
        filterFields: ['ClassId'],
        value: classId,
        condition: FilterOperator.EQUALS,
        filterType: FilterType.INPUT,
      };
      const res = await commonService.getList(ENDPOINTS.API_QUIZ_SESSION, {
        pageIndex: 1,
        pageSize: 100,
        orderByColumn: 'CreatedDate',
        orderByType: 'DESC',
        filters: JSON.stringify([classFilter]),
      });
      const data = res?.data?.data || res?.data;
      const list = Array.isArray(data?.list) ? data.list : [];
      setAssignments(
        list.filter((item: any) => String(item?.description || '').includes(ASSIGNMENT_MARKER))
      );
      setPage(1);
    } catch (error: any) {
      notificationService.error(error?.response?.data?.message || 'Không tải được danh sách bài tập');
      setAssignments([]);
    } finally {
      setLoading(false);
    }
  }, [classId]);

  useEffect(() => {
    if (!classId) return;
    void loadAssignments();
  }, [classId, loadAssignments]);

  useEffect(() => {
    if (canManage || assignments.length === 0) return;
    const endedIds = assignments
      .filter((a: any) => a?.status === QuizSessionStatus.Ended && a?.id)
      .map((a: any) => String(a.id));
    if (endedIds.length === 0) {
      setCompletedSessionIds(new Set());
      return;
    }
    const checkCompleted = async () => {
      const completed = new Set<string>();
      await Promise.all(
        endedIds.map(async (id: string) => {
          try {
            const res = await realtimeQuizService.getMyQuizResults(id);
            const raw: any = res?.data;
            const view = raw?.data ?? raw;
            if (view?.totalQuestions != null) completed.add(id);
          } catch {
            /* chưa làm hoặc chưa có kết quả */
          }
        })
      );
      setCompletedSessionIds(completed);
    };
    void checkCompleted();
  }, [canManage, assignments]);

  const handleAssign = async (record: any) => {
    const id = String(record?.id || '');
    if (!id) return;
    try {
      setAssigningId(id);
      const res = await commonService.post(`${ENDPOINTS.API_QUIZ_SESSION}/${id}/assign`, {});
      if (res?.data?.isSuccess === false) {
        notificationService.error(res?.data?.message || 'Giao bài tập thất bại');
        return;
      }
      notificationService.success('Đã giao bài tập cho học sinh.');
      await loadAssignments();
    } catch (error: any) {
      notificationService.error(error?.response?.data?.message || 'Giao bài tập thất bại');
    } finally {
      setAssigningId(null);
    }
  };

  const handleEdit = (record: any) => {
    if (!classId || !record?.id) return;
    navigate(`/user/classes/${classId}/assignments/${record.id}`);
  };

  const handleDelete = (record: any) => {
    if (!record?.id) return;
    Modal.confirm({
      title: 'Xóa bài tập?',
      content: 'Hành động này không thể hoàn tác.',
      okText: 'Xóa',
      cancelText: 'Hủy',
      okButtonProps: { danger: true },
      onOk: async () => {
        try {
          const response = await commonService.delete(ENDPOINTS.API_QUIZ_SESSION, String(record.id));
          if (response.data?.isSuccess === false) {
            notificationService.error(response.data?.message || 'Xóa bài tập thất bại');
            return;
          }
          notificationService.success('Xóa bài tập thành công');
          await loadAssignments();
        } catch (error: any) {
          notificationService.error(error?.response?.data?.message || 'Xóa bài tập thất bại');
        }
      },
    });
  };

  const handlePrimary = (record: any) => {
    const id = String(record?.id ?? '');
    if (!id) return;
    const completed = completedSessionIds.has(id);
    navigate(completed ? `/user/quiz-results/${id}` : `/user/quiz-play/${id}`);
  };

  const total = assignments.length;
  const paginated = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return assignments.slice(start, start + PAGE_SIZE);
  }, [assignments, page]);

  useEffect(() => {
    const maxPage = Math.max(1, Math.ceil(total / PAGE_SIZE) || 1);
    if (page > maxPage) setPage(maxPage);
  }, [total, page]);

  return (
    <div
      className="space-y-6 rounded-3xl p-6"
      style={{ background: 'linear-gradient(180deg, #fffbeb 0%, #fef3c7 45%, #fde68a 100%)' }}
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="text-3xl animate-float" aria-hidden><FileTextOutlined /></span>
          <div>
            <h2
              className="text-2xl font-bold text-amber-900"
              style={{ fontFamily: "'Nunito', sans-serif" }}
            >
              {canManage ? 'Nhiệm vụ bài tập' : 'Bài tập của tớ'}
            </h2>
            <p className="text-amber-800/90 text-sm mt-0.5" style={{ fontFamily: "'Nunito', sans-serif" }}>
              {canManage ? 'Tạo và giao bài — học sinh làm như chơi game!' : 'Hoàn thành để nhận thưởng ảo nhé!'}
            </p>
          </div>
        </div>
        {canManage && (
          <Button
            type="primary"
            size="large"
            className="!rounded-2xl !font-bold !px-6 !h-12"
            style={{
              background: 'linear-gradient(135deg, #f59e0b 0%, #ea580c 100%)',
              border: 'none',
              fontFamily: "'Nunito', sans-serif",
              boxShadow: '0 8px 24px rgba(234, 88, 12, 0.45)',
            }}
            icon={<PlusOutlined />}
            onClick={() => {
              if (!classId) return;
              navigate(`/user/classes/${classId}/assignments/new`);
            }}
          >
            Tạo bài tập mới
          </Button>
        )}
      </div>

      <Spin spinning={loading} tip="Đang tải bài tập…">
        {total === 0 ? (
          <div
            className="rounded-3xl p-12 text-center border-2 border-dashed border-amber-400/60"
            style={{ background: 'rgba(255,255,255,0.55)' }}
          >
            <p className="text-5xl mb-4"><TrophyOutlined /></p>
            <Empty
              description={
                <span style={{ fontFamily: "'Nunito', sans-serif" }} className="text-amber-900 text-base font-semibold">
                  {canManage
                    ? 'Chưa có bài tập. Tạo nhiệm vụ đầu tiên cho lớp nhé!'
                    : 'Chưa có bài tập nào. Học vui nhé!'}
                </span>
              }
            />
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 md:gap-6">
              {paginated.map((record, idx) => {
                const id = String(record?.id ?? '');
                const globalIndex = (page - 1) * PAGE_SIZE + idx;
                return (
                  <AssignmentGameCard
                    key={id}
                    record={record}
                    index={globalIndex}
                    canManage={canManage}
                    assigningId={assigningId}
                    completed={completedSessionIds.has(id)}
                    onAssign={() => handleAssign(record)}
                    onEdit={() => handleEdit(record)}
                    onDelete={() => handleDelete(record)}
                    onPrimary={() => handlePrimary(record)}
                  />
                );
              })}
            </div>

            {total > PAGE_SIZE && (
              <div className="flex justify-center pt-4">
                <Pagination
                  current={page}
                  pageSize={PAGE_SIZE}
                  total={total}
                  showSizeChanger={false}
                  onChange={(p) => setPage(p)}
                  showTotal={(t, range) => (
                    <span style={{ fontFamily: "'Nunito', sans-serif" }} className="text-amber-900">
                      {range[0]}–{range[1]} / {t} bài
                    </span>
                  )}
                />
              </div>
            )}
          </>
        )}
      </Spin>
    </div>
  );
};
