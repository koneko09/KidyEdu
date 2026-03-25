import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button, Card, Spin } from 'antd';
import { ArrowLeftOutlined, CheckCircleOutlined, CloseCircleOutlined } from '@ant-design/icons';
import { realtimeQuizService, type MyQuizResultsView } from '@/api/service/realtime-quiz';
import { notificationService } from '@/api/service';

export const UserQuizResultsPage = () => {
  const { sessionId } = useParams<{ sessionId: string }>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [results, setResults] = useState<MyQuizResultsView | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!sessionId) return;
    const fetchResults = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await realtimeQuizService.getMyQuizResults(sessionId);
        const raw: any = res?.data;
        const level1 = raw?.data ?? raw?.Data ?? raw;
        const view = level1?.data ?? level1?.Data ?? level1;
        if (view?.totalQuestions != null) {
          const wrongQuestions = Array.isArray(view?.wrongQuestions ?? view?.WrongQuestions ?? level1?.wrongQuestions)
            ? (view.wrongQuestions ?? view.WrongQuestions ?? level1.wrongQuestions).map((w: any) => ({
                orderNumber: Number(w?.orderNumber ?? w?.OrderNumber ?? 0),
                questionContent: String(w?.questionContent ?? w?.QuestionContent ?? ''),
                correctAnswerContents: Array.isArray(w?.correctAnswerContents ?? w?.CorrectAnswerContents)
                  ? (w.correctAnswerContents ?? w.CorrectAnswerContents)
                  : [],
                myAnswerContents: Array.isArray(w?.myAnswerContents ?? w?.MyAnswerContents)
                  ? (w.myAnswerContents ?? w.MyAnswerContents)
                  : [],
              }))
            : [];
          setResults({
            totalQuestions: Number(view.totalQuestions ?? view.TotalQuestions ?? 0),
            correctCount: Number(view.correctCount ?? view.CorrectCount ?? 0),
            wrongQuestions,
          });
        } else {
          setError('Không thể tải kết quả bài làm.');
        }
      } catch (err: any) {
        const msg = err?.response?.data?.message ?? err?.message ?? 'Không thể tải chi tiết bài làm.';
        setError(msg);
        notificationService.error(msg);
      } finally {
        setLoading(false);
      }
    };
    void fetchResults();
  }, [sessionId]);

  const handleBack = () => navigate(-1);

  if (!sessionId) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-500">Không tìm thấy phiên bài tập.</p>
        <Button onClick={() => navigate(-1)} className="ml-4">Quay lại</Button>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Spin size="large" tip="Đang tải chi tiết bài làm..." />
      </div>
    );
  }

  if (error || !results) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4">
        <p className="text-red-500 mb-4">{error ?? 'Không có dữ liệu kết quả.'}</p>
        <Button type="primary" icon={<ArrowLeftOutlined />} onClick={handleBack}>
          Quay lại
        </Button>
      </div>
    );
  }

  const correct = results.correctCount ?? 0;
  const total = results.totalQuestions ?? 0;
  const wrong = Math.max(total - correct, 0);
  const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;
  const wrongQuestions = results.wrongQuestions ?? [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <Button
          type="text"
          icon={<ArrowLeftOutlined />}
          onClick={handleBack}
          className="mb-4 text-gray-600 hover:text-gray-800"
        >
          Quay lại
        </Button>

        <Card className="!rounded-2xl shadow-lg mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Chi tiết bài làm</h1>
          <div className="flex flex-wrap gap-4 mb-6">
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-100 text-emerald-800">
              <CheckCircleOutlined className="text-xl" />
              <span className="font-semibold">{correct} câu đúng</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-100 text-rose-800">
              <CloseCircleOutlined className="text-xl" />
              <span className="font-semibold">{wrong} câu sai</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-200 text-slate-800">
              <span className="font-semibold">
                {correct}/{total} câu ({percentage}%)
              </span>
            </div>
          </div>

          {wrongQuestions.length > 0 ? (
            <>
              <h2 className="text-lg font-semibold text-gray-700 mb-3">Các câu chưa đúng</h2>
              <div className="space-y-4">
                {wrongQuestions.map((wq: any, idx: number) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl border border-rose-200 bg-rose-50/50"
                  >
                    <p className="text-sm font-medium text-rose-700 mb-1">
                      Câu {wq.orderNumber}
                    </p>
                    <p className="text-gray-800 mb-2 whitespace-pre-wrap">{wq.questionContent}</p>
                    <div className="space-y-1 text-sm">
                      <p className="text-rose-600">
                        <span className="font-medium">Đáp án của bạn: </span>
                        {(wq.myAnswerContents ?? []).length > 0
                          ? (wq.myAnswerContents as string[]).join(', ')
                          : '(Chưa trả lời)'}
                      </p>
                      <p className="text-emerald-700">
                        <span className="font-medium">Đáp án đúng: </span>
                        {(wq.correctAnswerContents ?? []).length > 0
                          ? (wq.correctAnswerContents as string[]).join(', ')
                          : '-'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <p className="text-emerald-600 font-medium">Bạn đã trả lời đúng tất cả các câu!</p>
          )}
        </Card>
      </div>
    </div>
  );
};
