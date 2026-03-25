import { useState, useEffect, type FC } from 'react';
import type { RealtimeQuestionView } from '@/api/service/realtime-quiz';

const ANSWER_STYLES = [
  { bg: 'bg-[#E21B3C]', hover: 'hover:bg-[#c8162f]', icon: '▲' },
  { bg: 'bg-[#1368CE]', hover: 'hover:bg-[#0f56ab]', icon: '◆' },
  { bg: 'bg-[#D89E00]', hover: 'hover:bg-[#b88600]', icon: '●' },
  { bg: 'bg-[#26890C]', hover: 'hover:bg-[#1e6e09]', icon: '■' },
];

interface KahootPlayerAnswerProps {
  question: RealtimeQuestionView;
  questionNumber: number;
  totalQuestions: number;
  loading: boolean;
  onSubmit: (answerId: string) => void;
  onSubmitText: (text: string) => void;
}

export const KahootPlayerAnswer: FC<KahootPlayerAnswerProps> = ({
  question,
  questionNumber,
  totalQuestions,
  loading,
  onSubmit,
  onSubmitText,
}) => {
  const [selected, setSelected] = useState<string | null>(null);
  const [textAnswer, setTextAnswer] = useState('');
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    setSelected(null);
    setTextAnswer('');
    if (!question.endsAt) return;
    const endTime = new Date(question.endsAt).getTime();
    const remaining = Math.max(0, Math.floor((endTime - Date.now()) / 1000));
    setTimeLeft(remaining);
  }, [question.questionId]);

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft > 0]);

  const handleSelect = (answerId: string) => {
    if (selected || loading) return;
    setSelected(answerId);
    onSubmit(answerId);
  };

  const answers = question.answers ?? [];
  const isTextQuestion = question.type === 2;

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-br from-[#46178F] to-[#2D0A6B] flex flex-col">
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-3">
        <span className="text-white/70 font-bold">
          Câu {questionNumber}/{totalQuestions}
        </span>
        <div className={`px-4 py-1 rounded-full font-black text-lg ${timeLeft <= 5 ? 'bg-[#E21B3C] text-white' : 'bg-white/20 text-white'}`}>
          {timeLeft}s
        </div>
      </div>

      {/* Question content (shown on player too for better UX) */}
      <div className="px-4 py-4">
        <div className="bg-white rounded-xl px-6 py-4 text-center shadow-lg">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900">
            {question.content || 'Câu hỏi'}
          </h2>
        </div>
      </div>

      {/* Answer area */}
      {isTextQuestion ? (
        <div className="flex-1 flex flex-col items-center justify-center px-6 gap-4">
          <input
            type="text"
            value={textAnswer}
            onChange={(e) => setTextAnswer(e.target.value)}
            placeholder="Nhập đáp án của bạn..."
            className="w-full max-w-md text-center text-2xl font-bold bg-white rounded-xl px-6 py-4 outline-none"
          />
          <button
            onClick={() => {
              if (textAnswer.trim()) {
                setSelected('text');
                onSubmitText(textAnswer.trim());
              }
            }}
            disabled={!textAnswer.trim() || loading}
            className="bg-white text-[#46178F] font-black text-xl px-12 py-4 rounded-xl shadow-lg hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
          >
            Gửi đáp án
          </button>
        </div>
      ) : (
        <div className="flex-1 grid grid-cols-2 gap-3 p-3">
          {answers.map((answer, index) => {
            const style = ANSWER_STYLES[index % ANSWER_STYLES.length];
            return (
              <button
                key={answer.answerId}
                onClick={() => handleSelect(answer.answerId)}
                disabled={loading}
                className={`${style.bg} ${style.hover} rounded-xl flex flex-col items-center justify-center gap-2 shadow-lg active:scale-95 transition-all duration-150 disabled:opacity-50`}
              >
                <span className="text-white text-4xl font-bold opacity-80">{style.icon}</span>
                <span className="text-white text-lg md:text-xl font-bold px-4 text-center line-clamp-3">
                  {answer.content || `Đáp án ${index + 1}`}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
