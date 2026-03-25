import { useEffect, useState, type FC } from 'react';
import { Users, Play, Loader2, Star, PartyPopper } from 'lucide-react';

interface Participant {
  userId: string;
  fullName?: string;
}

interface KahootLobbyProps {
  sessionId: string;
  participants: Participant[];
  loading: boolean;
  onStart: () => void;
  startDisabled?: boolean;
  onCreateLobby?: () => void;
  createLobbyDisabled?: boolean;
}

export const KahootLobby: FC<KahootLobbyProps> = ({
  sessionId: _sessionId,
  participants,
  loading,
  onStart,
  startDisabled = false,
  onCreateLobby,
  createLobbyDisabled = false,
}) => {
  const [dots, setDots] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => (prev.length >= 3 ? '' : prev + '.'));
    }, 500);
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
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-float-soft opacity-40"
            style={{
              left: `${(i * 7 + 3) % 97}%`,
              top: `${(i * 11 + 2) % 97}%`,
              animationDelay: `${i * 0.2}s`,
            }}
          >
            <Star
              size={18 + (i % 3) * 8}
              fill="#FFD700"
              stroke="#FFA500"
              className="drop-shadow-md"
            />
          </div>
        ))}
      </div>

      {/* Header */}
      <div className="relative z-10 text-center mb-6">
        <PartyPopper className="inline-block w-14 h-14 text-amber-200 mb-3 animate-star-pulse drop-shadow-lg" />
        <h1
          className="text-5xl md:text-7xl font-bold text-white drop-shadow-lg tracking-tight"
          style={{
            textShadow: '2px 2px 4px rgba(0,0,0,0.2), 0 0 20px rgba(255,255,255,0.2)',
          }}
        >
          KidyEdu Quiz!
        </h1>
        <p className="text-white/90 text-lg md:text-xl mt-2 font-medium">
          Trò chơi kiến thức trực tuyến
        </p>
      </div>

      {/* Participants section - prominent & playful */}
      <div className="relative z-10 flex flex-col items-center gap-6 mb-6">
        <div
          className="flex items-center gap-4 bg-white/25 backdrop-blur-md rounded-2xl px-8 py-4 border-2 border-white/40 shadow-xl"
          style={{
            boxShadow: '0 8px 32px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.4)',
          }}
        >
          <div className="w-14 h-14 rounded-full bg-amber-400/90 flex items-center justify-center shadow-lg">
            <Users className="text-white w-7 h-7" strokeWidth={2.5} />
          </div>
          <div>
            <p className="text-white text-3xl md:text-4xl font-black">{participants.length}</p>
            <p className="text-white/90 text-lg font-semibold">người đã tham gia{dots}</p>
          </div>
        </div>

        {/* Player avatars - colorful cards */}
        {participants.length > 0 ? (
          <div className="flex flex-wrap justify-center gap-3 max-w-2xl px-4">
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
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-lg"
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
        ) : (
          <p className="text-white/80 text-lg font-medium animate-pulse">
            Đang chờ học sinh tham gia...
          </p>
        )}
      </div>

      {/* Action buttons */}
      <div className="relative z-10 flex flex-col items-center gap-4 mt-2">
        {onCreateLobby && (
          <button
            onClick={onCreateLobby}
            disabled={loading || createLobbyDisabled}
            className="flex items-center gap-3 bg-white/20 text-white font-bold text-xl px-10 py-4 rounded-2xl border-2 border-white/40 shadow-xl hover:scale-105 active:scale-95 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Tạo phòng
          </button>
        )}
        <button
          onClick={onStart}
          disabled={loading || startDisabled}
          className="flex items-center gap-3 bg-white text-purple-600 font-bold text-xl px-14 py-5 rounded-2xl shadow-2xl hover:scale-105 hover:shadow-amber-200/40 active:scale-95 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 border-2 border-amber-200/50"
          style={{
            boxShadow: '0 8px 30px rgba(255,255,255,0.4), 0 4px 15px rgba(102,126,234,0.3)',
          }}
        >
          {loading ? (
            <Loader2 className="animate-spin" size={28} />
          ) : (
            <Play size={28} className="transition-transform" fill="currentColor" />
          )}
          Bắt đầu
        </button>
      </div>
    </div>
  );
};
