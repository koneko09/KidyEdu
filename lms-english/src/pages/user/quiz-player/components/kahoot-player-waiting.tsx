import { useEffect, useState, type FC } from 'react';
import { Loader2, Star, CheckCircle2 } from 'lucide-react';

interface Participant {
  userId: string;
  fullName?: string;
}

interface KahootPlayerWaitingProps {
  sessionId: string;
  participants: Participant[];
  participantCount: number;
}

export const KahootPlayerWaiting: FC<KahootPlayerWaitingProps> = ({
  sessionId: _sessionId,
  participants,
  participantCount,
}) => {
  const [dots, setDots] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => (prev.length >= 3 ? '' : prev + '.'));
    }, 600);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden"
      style={{
        background: 'linear-gradient(165deg, #667eea 0%, #764ba2 35%, #f093fb 70%, #f5576c 100%)',
        fontFamily: "'Fredoka', sans-serif",
      }}
    >
      {/* Floating stars */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-float-soft opacity-40"
            style={{
              left: `${(i * 9 + 4) % 95}%`,
              top: `${(i * 13 + 3) % 95}%`,
              animationDelay: `${i * 0.25}s`,
            }}
          >
            <Star
              size={16 + (i % 2) * 10}
              fill="#FFD700"
              stroke="#FFA500"
              className="drop-shadow-md"
            />
          </div>
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center max-w-lg px-6">
        <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-emerald-400/90 mb-6 animate-star-pulse shadow-xl">
          <CheckCircle2 className="text-white w-12 h-12" strokeWidth={2.5} />
        </div>

        <h1
          className="text-4xl md:text-5xl font-bold text-white drop-shadow-lg mb-4"
          style={{
            textShadow: '2px 2px 4px rgba(0,0,0,0.2), 0 0 15px rgba(255,255,255,0.2)',
          }}
        >
          Bạn đã vào phòng!
        </h1>

        <div className="flex items-center justify-center gap-3 bg-white/20 backdrop-blur-md rounded-2xl px-6 py-4 mb-6 border-2 border-white/30">
          <Loader2 className="text-white animate-spin shrink-0" size={28} />
          <p className="text-white text-xl md:text-2xl font-bold">
            Đang chờ thầy/cô bắt đầu{dots}
          </p>
        </div>

        <div
          className="inline-flex items-center gap-3 bg-white/20 backdrop-blur-sm rounded-2xl px-6 py-3 mb-6"
          style={{
            boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
          }}
        >
          <span className="text-white text-2xl font-black">{participantCount}</span>
          <span className="text-white/90 text-lg font-semibold">người đã tham gia</span>
        </div>

        {/* Danh sách người tham gia */}
        {participants.length > 0 && (
          <div className="flex flex-wrap justify-center gap-3 max-w-2xl mb-6">
            {participants.map((p, i) => (
              <div
                key={p.userId}
                className="flex items-center gap-2 bg-white/25 backdrop-blur-sm rounded-2xl px-5 py-3 border-2 border-white/30 shadow-lg animate-bounce-in"
                style={{
                  animationDelay: `${i * 80}ms`,
                  boxShadow: '0 4px 15px rgba(0,0,0,0.15)',
                }}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-lg shrink-0"
                  style={{
                    background: ['#FF6B9D', '#4F46E5', '#F59E0B', '#10B981', '#8B5CF6'][i % 5],
                  }}
                >
                  {(p.fullName || '?')[0].toUpperCase()}
                </div>
                <span className="text-white font-bold text-base max-w-[120px] truncate">
                  {p.fullName || 'Ẩn danh'}
                </span>
              </div>
            ))}
          </div>
        )}

        <div className="flex justify-center gap-2 mt-4">
          {['#FF6B9D', '#4F46E5', '#F59E0B', '#10B981'].map((color, i) => (
            <div
              key={color}
              className="w-5 h-5 rounded-full animate-bounce shadow-md"
              style={{
                backgroundColor: color,
                animationDelay: `${i * 0.15}s`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
