import { useEffect, useState, type FC } from 'react';
import { BarChart3, CheckCircle, Clock, Users } from 'lucide-react';
import type { RealtimeQuestionView, RealtimeLeaderboardItem } from '@/api/service/realtime-quiz';

const ANSWER_COLORS = [
  { bg: 'bg-[#E21B3C]', icon: '▲' },
  { bg: 'bg-[#1368CE]', icon: '◆' },
  { bg: 'bg-[#D89E00]', icon: '●' },
  { bg: 'bg-[#26890C]', icon: '■' },
];

interface KahootQuestionHostProps {
  question: RealtimeQuestionView;
  questionNumber: number;
  totalQuestions: number;
  leaderboard: RealtimeLeaderboardItem[];
  answeredCount?: number;
  onTimeUp?: () => void;
}

export const KahootQuestionHost: FC<KahootQuestionHostProps> = ({
  question,
  questionNumber,
  totalQuestions,
  leaderboard,
  answeredCount,
  onTimeUp,
}) => {
  const [timeLeft, setTimeLeft] = useState(0);
  const [totalTime, setTotalTime] = useState(0);

  const players = Array.isArray(leaderboard) ? leaderboard : [];
  const answeredCountDisplay =
    answeredCount != null
      ? Math.max(0, Math.min(answeredCount, players.length))
      : players.filter((p) => p.correctCount > 0 || p.score > 0).length;

  const endsAt = question.endsAt ?? question.EndsAt;
  useEffect(() => {
    if (!endsAt) return;
    const endTime = new Date(endsAt).getTime();
    const now = Date.now();
    const remaining = Math.max(0, Math.floor((endTime - now) / 1000));
    setTimeLeft(remaining);
    setTotalTime(remaining);
  }, [endsAt]);

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          onTimeUp?.();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft > 0]);

  const progress = totalTime > 0 ? (timeLeft / totalTime) * 100 : 0;

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-br from-[#46178F] to-[#2D0A6B] flex flex-col lg:flex-row">
      {/* Bên trái: Thống kê học sinh – ưu tiên cho giáo viên */}
      <div className="flex-1 flex flex-col min-w-0 order-2 lg:order-1">
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <BarChart3 className="text-white" size={24} />
            <div>
              <h2 className="text-white font-bold text-lg">Thống kê học sinh</h2>
              <p className="text-white/60 text-sm">
                Theo dõi tiến độ và điểm của học sinh – Chỉ xem, không cần làm bài
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="bg-white/10 rounded-lg px-3 py-1.5 text-white text-sm">
              <Clock size={14} className="inline mr-1" />
              {timeLeft}s
            </span>
            <span className="bg-white/10 rounded-lg px-3 py-1.5 text-white text-sm">
              Câu {questionNumber}/{totalQuestions}
            </span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {players.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-white/50">
              <Users size={48} className="mb-4 opacity-50" />
              <p className="text-lg font-medium">Chưa có học sinh tham gia</p>
              <p className="text-sm mt-1">Học sinh sẽ hiển thị tại đây khi tham gia và làm bài</p>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {players.map((player, i) => (
                <div
                  key={player.userId}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-white/50 font-bold text-sm">#{i + 1}</span>
                        <p className="text-white font-semibold truncate">
                          {player.fullName || 'Ẩn danh'}
                        </p>
                      </div>
                      <div className="mt-3">
                        <p className="text-white/70 text-sm mb-1">
                          Đã làm đúng: <strong>{player.correctCount}</strong>/{totalQuestions} câu
                        </p>
                        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-green-400 rounded-full transition-all duration-500"
                            style={{
                              width:
                                totalQuestions > 0
                                  ? `${Math.min((player.correctCount / totalQuestions) * 100, 100)}%`
                                  : '0%',
                            }}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-yellow-400 font-bold text-xl">{player.score}</p>
                      <p className="text-white/50 text-xs">điểm tổng</p>
                      {player.streak > 1 && (
                        <span className="text-orange-400 text-xs">x{player.streak}</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Tóm tắt đã trả lời câu hiện tại */}
          {players.length > 0 && (
            <div className="mt-6 flex items-center gap-2 bg-white/5 rounded-xl px-4 py-3">
              <CheckCircle size={20} className="text-green-400" />
              <span className="text-white">
                <strong>{answeredCountDisplay}</strong>/{players.length} học sinh đã trả lời câu này
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Bên phải: Câu hỏi đang chiếu (chỉ xem, để giáo viên tham khảo / chiếu màn) */}
      <div className="w-full lg:w-[420px] shrink-0 bg-black/20 border-l border-white/10 flex flex-col order-1 lg:order-2">
        <div className="px-4 py-3 border-b border-white/10 text-center">
          <p className="text-white/60 text-xs">Câu hỏi đang hiển thị cho học sinh</p>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center p-6">
          <div className="relative mb-4">
            <svg width="80" height="80" className="transform -rotate-90">
              <circle cx="40" cy="40" r="35" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="5" />
              <circle
                cx="40"
                cy="40"
                r="35"
                fill="none"
                stroke={timeLeft <= 5 ? '#E21B3C' : '#fff'}
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 35}
                strokeDashoffset={2 * Math.PI * 35 - (progress / 100) * 2 * Math.PI * 35}
                className="transition-all duration-1000 ease-linear"
              />
            </svg>
            <span
              className={`absolute inset-0 flex items-center justify-center text-xl font-black ${
                timeLeft <= 5 ? 'text-[#E21B3C]' : 'text-white'
              }`}
            >
              {timeLeft}
            </span>
          </div>
          <div className="bg-white rounded-xl px-6 py-4 w-full text-center shadow-lg mb-4">
            <h3 className="text-lg font-bold text-gray-900">
              {question.content ?? question.Content ?? 'Câu hỏi'}
            </h3>
          </div>
          <div className="grid grid-cols-2 gap-2 w-full">
            {(question.answers ?? question.Answers ?? []).map((answer: any, index: number) => {
              const color = ANSWER_COLORS[index % ANSWER_COLORS.length];
              const ans = answer ?? {};
              const ansId = ans.answerId ?? ans.AnswerId;
              const ansContent = ans.content ?? ans.Content;
              return (
                <div
                  key={ansId ?? index}
                  className={`${color.bg} rounded-lg px-3 py-2 flex items-center gap-2 opacity-90`}
                >
                  <span className="text-white text-sm font-bold">{color.icon}</span>
                  <span className="text-white text-sm font-medium truncate">
                    {ansContent || `Đáp án ${index + 1}`}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
