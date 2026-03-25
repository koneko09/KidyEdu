import { type FC } from 'react';
import type { RealtimeQuestionStatsView, RealtimeQuestionView } from '@/api/service/realtime-quiz';

const ANSWER_COLORS = ['#E21B3C', '#1368CE', '#D89E00', '#26890C'];
const ANSWER_ICONS = ['▲', '◆', '●', '■'];

interface KahootAnswerStatsProps {
  question: RealtimeQuestionView;
  onContinue: () => void;
  hideContinue?: boolean;
  stats?: RealtimeQuestionStatsView | null;
  loadingStats?: boolean;
}

export const KahootAnswerStats: FC<KahootAnswerStatsProps> = ({
  question,
  onContinue,
  hideContinue = false,
  stats,
  loadingStats = false,
}) => {
  const answers = question.answers ?? [];

  if (loadingStats && (!stats || !stats.options || stats.options.length === 0)) {
    return (
      <div className="fixed inset-0 z-50 bg-gradient-to-br from-[#46178F] to-[#2D0A6B] flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-white/30 border-t-white rounded-full animate-spin mx-auto" />
      </div>
    );
  }

  const safeStats = stats ?? null;

  if ((!safeStats || safeStats.options.length === 0) && answers.length === 0) {
    return (
      <div className="fixed inset-0 z-50 bg-gradient-to-br from-[#46178F] to-[#2D0A6B] flex items-center justify-center">
        {!hideContinue && (
          <button
            onClick={onContinue}
            className="bg-white text-[#46178F] font-black text-xl px-12 py-4 rounded-xl"
          >
            Tiếp tục
          </button>
        )}
      </div>
    );
  }

  const totalAnswered = safeStats?.totalAnswered ?? 0;
  const questionType = safeStats?.questionType ?? question.type;
  const options = safeStats?.options ?? [];
  const maxCount = Math.max(1, ...options.map((o) => o.count ?? 0));

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-br from-[#46178F] to-[#2D0A6B] flex flex-col">
      {/* Header */}
      <div className="text-center py-6">
        <h2 className="text-2xl font-bold text-white mb-2">Kết quả</h2>
        <div className="bg-white/10 inline-block rounded-xl px-6 py-3">
          <p className="text-white text-lg font-semibold">{question.content}</p>
          {totalAnswered > 0 && (
            <p className="text-white/60 text-xs mt-1">{totalAnswered} đã trả lời</p>
          )}
        </div>
      </div>

      {/* Bar chart */}
      <div className="flex-1 flex items-end justify-center gap-6 px-8 pb-8">
        {options.length ? (
          options.map((opt, index) => {
            const heightPercent = ((opt.count ?? 0) / maxCount) * 100;
            const color = opt.isCorrect ? '#26890C' : ANSWER_COLORS[index % ANSWER_COLORS.length];
            return (
              <div key={`${opt.answerId}-${index}`} className="flex flex-col items-center gap-2 flex-1 max-w-[200px]">
                <span className="text-white font-bold text-lg">{opt.count}</span>
                <div
                  className="w-full rounded-t-xl transition-all duration-700 ease-out"
                  style={{
                    backgroundColor: color,
                    height: `${Math.max(heightPercent, 10)}%`,
                    minHeight: '40px',
                  }}
                />
                <div
                  className="w-full rounded-xl py-3 flex items-center justify-center gap-2"
                  style={{ backgroundColor: color }}
                >
                  <span className="text-white text-xl font-bold">
                    {questionType === 3 ? '' : ANSWER_ICONS[index % ANSWER_ICONS.length]}
                  </span>
                  <span className="text-white text-sm font-semibold truncate max-w-[100px]">
                    {opt.content}
                  </span>
                </div>
              </div>
            );
          })
        ) : (
          // Fallback: backend chưa trả stats (hoặc đang lỗi). Không dùng số ngẫu nhiên để tránh sai Kahoot.
          <div className="text-white/60 text-sm">{loadingStats ? 'Đang tải...' : 'Chưa có thống kê câu hỏi.'}</div>
        )}
      </div>

      {/* Continue button */}
      {!hideContinue && (
        <div className="text-center pb-8">
          <button
            onClick={onContinue}
            className="bg-white text-[#46178F] font-black text-xl px-12 py-4 rounded-xl shadow-2xl hover:scale-105 active:scale-95 transition-all duration-200"
          >
            Tiếp tục
          </button>
        </div>
      )}
    </div>
  );
};
