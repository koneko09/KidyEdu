import { useState, useEffect, type FC } from 'react';
import { Trophy, Star, PartyPopper, CheckCircle2, XCircle } from 'lucide-react';
import type { MyQuizResultsView } from '@/api/service/realtime-quiz';
import { Bar, BarChart, Cell, ResponsiveContainer, XAxis, YAxis } from 'recharts';

interface KahootPlayerMyResultsProps {
  results: MyQuizResultsView;
  onContinue: () => void;
}

export const KahootPlayerMyResults: FC<KahootPlayerMyResultsProps> = ({
  results,
  onContinue,
}) => {
  const [animated, setAnimated] = useState(false);
  const safeResults = results ?? {
    totalQuestions: 0,
    correctCount: 0,
    wrongQuestions: [],
  };

  const correct = safeResults.correctCount ?? 0;
  const total = safeResults.totalQuestions ?? 0;
  const wrong = Math.max(total - correct, 0);
  const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;
  const isGreatScore = total > 0 && percentage >= 80;

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(true), 200);
    return () => clearTimeout(timer);
  }, []);

  const chartData = [
    { name: 'Đúng', value: correct, color: '#10B981', fill: 'url(#correctGrad)' },
    { name: 'Sai', value: wrong, color: '#EF4444', fill: 'url(#wrongGrad)' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4 overflow-hidden"
      style={{
        background: 'linear-gradient(165deg, #667eea 0%, #764ba2 35%, #f093fb 70%, #f5576c 100%)',
        fontFamily: "'Fredoka', sans-serif",
      }}
    >
      {/* Floating stars */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-float-soft opacity-40"
            style={{
              left: `${(i * 12 + 5) % 95}%`,
              top: `${(i * 15 + 2) % 95}%`,
              animationDelay: `${i * 0.3}s`,
            }}
          >
            <Star
              size={16 + (i % 2) * 8}
              fill="#FFD700"
              stroke="#FFA500"
              className="drop-shadow-md"
            />
          </div>
        ))}
      </div>

      {/* Card */}
      <div
        className="relative z-10 w-full max-w-2xl bg-white/20 backdrop-blur-md rounded-3xl p-6 md:p-8 border-2 border-white/40 shadow-2xl animate-bounce-in"
        style={{
          boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.3)',
        }}
      >
        {/* Header with celebration */}
        <div className="text-center mb-6">
          {isGreatScore ? (
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-amber-400/90 mb-3 animate-star-pulse shadow-lg">
              <Trophy className="w-10 h-10 text-white" strokeWidth={2.5} />
            </div>
          ) : (
            <PartyPopper className="inline-block w-12 h-12 text-amber-300 mb-2 drop-shadow-md" />
          )}
          <h1
            className="text-4xl md:text-5xl font-bold text-white drop-shadow-lg"
            style={{
              textShadow: '2px 2px 4px rgba(0,0,0,0.2), 0 0 15px rgba(255,255,255,0.2)',
            }}
          >
            Kết quả của bạn
          </h1>
          <div className="flex flex-wrap items-center justify-center gap-3 mt-3">
            <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-emerald-500/80">
              <CheckCircle2 className="w-6 h-6 text-white" />
              <span className="text-white font-bold text-xl md:text-2xl">
                {correct} đúng
              </span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-rose-500/80">
              <XCircle className="w-6 h-6 text-white" />
              <span className="text-white font-bold text-xl md:text-2xl">
                {wrong} sai
              </span>
            </div>
          </div>
          <p className="text-white/95 font-semibold text-lg mt-2">
            {correct}/{total} câu đúng
            {total > 0 && (
              <span className="ml-2 text-amber-200">
                ({percentage}%)
              </span>
            )}
          </p>
        </div>

        {/* Chart */}
        <div className="w-full h-[240px] md:h-[280px]">
          {total > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} barCategoryGap="25%" layout="vertical" margin={{ left: 20, right: 20 }} barGap={8}>
              <defs>
                <linearGradient id="correctGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#10B981" />
                  <stop offset="100%" stopColor="#34D399" />
                </linearGradient>
                <linearGradient id="wrongGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#EF4444" />
                  <stop offset="100%" stopColor="#F87171" />
                </linearGradient>
              </defs>
              <XAxis type="number" hide />
              <YAxis
                type="category"
                dataKey="name"
                width={60}
                tick={{
                  fill: 'white',
                  fontSize: 16,
                  fontWeight: 600,
                }}
                axisLine={false}
                tickLine={false}
              />
              <Bar
                dataKey="value"
                radius={[0, 12, 12, 0]}
                maxBarSize={60}
                animationBegin={animated ? 0 : 1000}
                animationDuration={800}
              >
                {chartData.map((entry, idx) => (
                  // eslint-disable-next-line react/no-array-index-key
                  <Cell key={idx} fill={entry.fill || entry.color} stroke="none" />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-full text-white/80 font-semibold text-lg">
              Đang tải thống kê...
            </div>
          )}
        </div>

        {/* Button */}
        <div className="mt-6 flex justify-center">
          <button
            onClick={onContinue}
            className="bg-white text-purple-600 font-bold text-lg md:text-xl px-12 py-4 rounded-2xl shadow-2xl hover:scale-105 hover:shadow-amber-200/50 active:scale-95 transition-all duration-200 border-2 border-amber-200/50"
            style={{
              boxShadow: '0 8px 30px rgba(255,255,255,0.4), 0 4px 15px rgba(102,126,234,0.3)',
            }}
          >
            Hoàn tất
          </button>
        </div>
      </div>
    </div>
  );
};
