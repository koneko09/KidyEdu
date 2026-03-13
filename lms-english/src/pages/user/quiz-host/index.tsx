import { Alert } from 'antd';

import { QuizSessionStartMode } from '@/lib/enums/quiz';
import { useQuizHost } from './hooks/use-quiz-host';
import { QuizHostHeader } from './components/quiz-host-header';
import { QuizHostCreateSessionForm } from './components/quiz-host-create-session-form';
import { QuizHostSessionControls } from './components/quiz-host-session-controls';
import { QuizHostCurrentQuestion } from './components/quiz-host-current-question';
import { QuizHostLeaderboard } from './components/quiz-host-leaderboard';

export const UserQuizHostPage = () => {
  const {
    form,
    session,
    question,
    leaderboard,
    loading,
    startMode,
    questionAdvanceMode,
    autoAdvancePaused,
    hostCanForceNext,
    leaderboardColumns,
    setStartMode,
    setQuestionAdvanceMode,
    setHostCanForceNext,
    createSession,
    startSession,
    nextQuestion,
    updateAdvanceControl,
  } = useQuizHost();

  return (
    <div className="space-y-6">
      <QuizHostHeader />

      <QuizHostCreateSessionForm
        form={form}
        startMode={startMode}
        loading={loading}
        createSession={createSession}
        setStartMode={setStartMode}
        setQuestionAdvanceMode={setQuestionAdvanceMode}
        setHostCanForceNext={setHostCanForceNext}
      />

      {session && (
        <Alert
          type="info"
          showIcon
          message="2. Phiên đã được tạo"
          description={`Session: ${session.sessionId} | StartMode: ${session.startMode === QuizSessionStartMode.AUTO ? 'Auto' : 'Manual'} | NextMode: ${session.questionAdvanceMode === 1 ? 'Manual' : 'Auto'} | Status: ${session.status}`}
        />
      )}

      <QuizHostSessionControls
        session={session}
        loading={loading}
        hostCanForceNext={hostCanForceNext}
        autoAdvancePaused={autoAdvancePaused}
        questionAdvanceMode={questionAdvanceMode}
        startSession={startSession}
        nextQuestion={nextQuestion}
        updateAdvanceControl={updateAdvanceControl}
      />

      <QuizHostCurrentQuestion question={question} />

      <QuizHostLeaderboard leaderboard={leaderboard} leaderboardColumns={leaderboardColumns} />
    </div>
  );
};
