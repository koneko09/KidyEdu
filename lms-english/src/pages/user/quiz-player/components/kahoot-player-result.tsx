import { type FC } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';

interface KahootPlayerResultProps {
  isCorrect: boolean;
  pointsAwarded: number;
  streak: number;
  rank: number;
  totalPlayers: number;
  correctAnswerContents?: string[];
}

export const KahootPlayerResult: FC<KahootPlayerResultProps> = ({
  isCorrect,
  rank,
  totalPlayers,
  correctAnswerContents,
}) => {
  return (
    <div className={`fixed inset-0 z-50 flex flex-col items-center justify-center ${isCorrect ? 'bg-[#26890C]' : 'bg-[#E21B3C]'}`}>
      <div className="text-center space-y-6">
        {/* Icon */}
        <div className="flex justify-center">
          {isCorrect ? (
            <CheckCircle2 size={96} className="text-white" strokeWidth={3} />
          ) : (
            <XCircle size={96} className="text-white" strokeWidth={3} />
          )}
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-black text-white">
          {isCorrect ? 'Chính xác!' : 'Sai rồi!'}
        </h1>

        {/* Rank */}
        <p className="text-white/60 text-lg">
          Hạng {Math.max(1, rank)} / {totalPlayers}
        </p>

        {correctAnswerContents && correctAnswerContents.length > 0 && (
          <div className="mt-2">
            <div className="text-white text-lg font-black">Đáp án đúng</div>
            <div className="text-white/90 text-base font-semibold mt-1 space-y-1">
              {correctAnswerContents.map((c, i) => (
                <div key={`${c}-${i}`}>{c}</div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
