import { useEffect, useState, type FC } from 'react';
import { Trophy, Medal, Award, Star, PartyPopper } from 'lucide-react';
import type { RealtimeLeaderboardItem } from '@/api/service/realtime-quiz';

const RANK_ICONS = [
  { Icon: Trophy, color: '#FFD700', bg: 'bg-amber-400', shadow: 'shadow-amber-400/50' },
  { Icon: Medal, color: '#C0C0C0', bg: 'bg-slate-300', shadow: 'shadow-slate-400/50' },
  { Icon: Award, color: '#CD7F32', bg: 'bg-amber-700', shadow: 'shadow-amber-800/50' },
];

const BAR_COLORS = [
  'linear-gradient(135deg, #FF6B9D 0%, #FF8E53 100%)',
  'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)',
  'linear-gradient(135deg, #F59E0B 0%, #EF4444 100%)',
  'linear-gradient(135deg, #10B981 0%, #06B6D4 100%)',
  'linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)',
];

interface KahootLeaderboardScreenProps {
  leaderboard: RealtimeLeaderboardItem[];
  onContinue: () => void;
  isFinal?: boolean;
  hideContinue?: boolean;
}

export const KahootLeaderboardScreen: FC<KahootLeaderboardScreenProps> = ({
  leaderboard,
  onContinue,
  isFinal = false,
  hideContinue = false,
}) => {
  const [animated, setAnimated] = useState(false);
  const safeLeaderboard = Array.isArray(leaderboard) ? leaderboard : [];
  const top5 = safeLeaderboard.slice(0, 5);
  const maxScore = Math.max(1, ...top5.map((p) => p.score));

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(true), 150);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center overflow-hidden"
      style={{
        background: 'linear-gradient(165deg, #667eea 0%, #764ba2 35%, #f093fb 70%, #f5576c 100%)',
        fontFamily: "'Fredoka', sans-serif",
      }}
    >
      {/* Floating decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-float-soft opacity-30"
            style={{
              left: `${(i * 8 + 5) % 100}%`,
              top: `${(i * 12 + 3) % 100}%`,
              animationDelay: `${i * 0.2}s`,
            }}
          >
            <Star
              size={20 + (i % 3) * 10}
              fill="#FFD700"
              stroke="#FFA500"
              className="drop-shadow-md"
            />
          </div>
        ))}
      </div>

      {/* Confetti for final */}
      {isFinal && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-confetti-fall"
              style={{
                width: `${10 + (i % 5) * 4}px`,
                height: `${10 + (i % 5) * 4}px`,
                backgroundColor: ['#FFD700', '#FF6B9D', '#4F46E5', '#10B981', '#F59E0B', '#EC4899', '#06B6D4'][i % 7],
                borderRadius: i % 4 === 0 ? '50%' : i % 4 === 1 ? '4px' : '2px',
                left: `${(i * 7) % 100}%`,
                top: '-3%',
                animationDelay: `${(i * 0.08) % 2}s`,
                animationDuration: `${2.5 + (i % 3) * 0.5}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* Title with celebration */}
      <div className="relative z-10 py-6 md:py-8 text-center">
        {isFinal && (
          <PartyPopper
            className="inline-block mb-2 animate-star-pulse text-yellow-300 drop-shadow-lg"
            size={48}
          />
        )}
        <h1
          className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg"
          style={{
            textShadow: '2px 2px 4px rgba(0,0,0,0.2), 0 0 20px rgba(255,255,255,0.3)',
          }}
        >
          {isFinal ? 'Kết quả cuối cùng' : 'Bảng xếp hạng'}
        </h1>
        <p className="text-white/90 text-lg md:text-xl mt-1 font-medium">
          {isFinal ? 'Chúc mừng các bạn đã hoàn thành!' : 'Ai đang dẫn đầu nào?'}
        </p>
      </div>

      {/* Podium for final - top 3 */}
      {isFinal && top5.length >= 3 && (
        <div className="relative z-10 flex items-end justify-center gap-2 md:gap-6 mb-6 animate-bounce-in">
          {[1, 0, 2].map((podiumIdx, displayOrder) => {
            const player = top5[podiumIdx];
            if (!player) return null;
            const rankInfo = RANK_ICONS[podiumIdx];
            const heights = ['h-28 md:h-36', 'h-40 md:h-48', 'h-24 md:h-32'];
            return (
              <div
                key={player.userId}
                className="flex flex-col items-center"
                style={{ animationDelay: `${displayOrder * 100}ms` }}
              >
                <div
                  className={`w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center mb-2 shadow-xl ${rankInfo.bg}`}
                  style={{ boxShadow: `0 4px 20px ${rankInfo.color}66` }}
                >
                  {podiumIdx === 1 && <Trophy className="w-8 h-8 md:w-10 md:h-10 text-white" strokeWidth={2.5} />}
                  {podiumIdx === 0 && <Medal className="w-8 h-8 md:w-10 md:h-10 text-white" strokeWidth={2.5} />}
                  {podiumIdx === 2 && <Award className="w-8 h-8 md:w-10 md:h-10 text-white" strokeWidth={2.5} />}
                </div>
                <span className="text-white font-bold text-sm md:text-base mb-1 px-2 text-center max-w-[100px] truncate drop-shadow-md">
                  {player.fullName || 'Ẩn danh'}
                </span>
                <span className="text-white/95 font-semibold text-sm mb-2">{player.score} điểm</span>
                <div
                  className={`w-20 md:w-28 ${heights[podiumIdx]} rounded-t-2xl transition-all duration-700 flex items-start justify-center pt-2`}
                  style={{
                    background: `linear-gradient(180deg, ${rankInfo.color} 0%, ${rankInfo.color}88 100%)`,
                    boxShadow: `inset 0 2px 10px rgba(255,255,255,0.3), 0 4px 15px rgba(0,0,0,0.2)`,
                  }}
                >
                  <span className="text-2xl md:text-3xl font-black text-white drop-shadow">
                    {podiumIdx + 1}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Leaderboard bars - colorful cards */}
      <div className="relative z-10 flex-1 w-full max-w-2xl px-4 md:px-6 space-y-3 overflow-auto">
        {top5.map((player, i) => {
          const rankInfo = i < 3 ? RANK_ICONS[i] : null;
          const barStyle = BAR_COLORS[i % BAR_COLORS.length];
          return (
            <div
              key={player.userId}
              className="flex items-center gap-3 md:gap-4 animate-slide-up"
              style={{ animationDelay: `${i * 80}ms`, animationFillMode: 'backwards' }}
            >
              {/* Rank badge */}
              <div className="flex-shrink-0 w-12 h-12 md:w-14 md:h-14 rounded-xl flex items-center justify-center bg-white/20 backdrop-blur-sm border-2 border-white/40 shadow-lg">
                {rankInfo ? (
                  i === 0 ? (
                    <Trophy className="w-6 h-6 md:w-7 md:h-7" style={{ color: rankInfo.color }} strokeWidth={2.5} />
                  ) : i === 1 ? (
                    <Medal className="w-6 h-6 md:w-7 md:h-7" style={{ color: rankInfo.color }} strokeWidth={2.5} />
                  ) : (
                    <Award className="w-6 h-6 md:w-7 md:h-7" style={{ color: rankInfo.color }} strokeWidth={2.5} />
                  )
                ) : (
                  <span className="text-white font-black text-lg md:text-xl">{i + 1}</span>
                )}
              </div>

              {/* Progress bar card */}
              <div className="flex-1 relative h-16 md:h-[4.5rem] rounded-2xl overflow-hidden bg-white/25 backdrop-blur-sm border-2 border-white/30 shadow-xl">
                <div
                  className="absolute inset-y-0 left-0 rounded-2xl transition-all duration-1000 ease-out flex items-center px-4 md:px-5"
                  style={{
                    width: animated ? `${Math.max((player.score / maxScore) * 100, 20)}%` : '0%',
                    background: barStyle,
                    boxShadow: 'inset 0 2px 10px rgba(255,255,255,0.3)',
                  }}
                >
                  <span className="text-white font-bold text-base md:text-lg truncate drop-shadow-md">
                    {player.fullName || 'Ẩn danh'}
                  </span>
                </div>
              </div>

              {/* Score */}
              <div className="flex-shrink-0 w-16 md:w-20 text-right">
                <span className="text-white font-black text-lg md:text-xl drop-shadow-md">
                  {player.score}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Continue button */}
      {!hideContinue && (
        <div className="relative z-10 py-6 md:py-8">
          <button
            onClick={onContinue}
            className="bg-white text-purple-600 font-bold text-lg md:text-xl px-10 md:px-14 py-4 rounded-2xl shadow-2xl hover:scale-105 hover:shadow-amber-200/50 active:scale-95 transition-all duration-200 border-2 border-amber-200/50"
            style={{
              boxShadow: '0 8px 30px rgba(255,255,255,0.4), 0 4px 15px rgba(102,126,234,0.3)',
            }}
          >
            {isFinal ? 'Kết thúc' : 'Câu tiếp theo'}
          </button>
        </div>
      )}
    </div>
  );
};
