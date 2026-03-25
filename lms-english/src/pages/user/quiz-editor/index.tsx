import { useNavigate } from 'react-router-dom';
import { Divider } from 'antd';
import { QuizForm } from './components/quiz-form.tsx';
import { EditorHeader } from './components/editor-header';
import { QuestionBankList } from './components/question-bank-list';
import { SelectedQuestionList } from './components/selected-question-list';
import { useQuizEditor } from './hooks/use-quiz-editor';

export const UserQuizEditorPage = () => {
  const navigate = useNavigate();
  const {
    form,
    isView,
    isCreate,
    isAssignmentBuilder,
    backUrl,
    questions,
    questionTotalRow,
    questionRequest,
    selectedQuestions,
    selectedQuestionIds,
    handleSave,
    toggleQuestion,
    handleUpdateQuestion,
    handleQuestionSearch,
    handleQuestionPageChange,
  } = useQuizEditor();

  return (
    <div className="p-6 bg-white rounded space-y-6">
      <EditorHeader
        isView={isView}
        isCreate={isCreate}
        entityName={isAssignmentBuilder ? 'bài tập' : 'quiz'}
        backUrl={backUrl}
        onBack={(url) => navigate(url)}
        onSave={handleSave}
      />

      <QuizForm form={form} isView={isView} />

      <Divider>Ngân hàng câu hỏi</Divider>
      <QuestionBankList
        isView={isView}
        questions={questions}
        questionTotalRow={questionTotalRow}
        questionRequest={questionRequest}
        onSearch={handleQuestionSearch}
        onPageChange={handleQuestionPageChange}
        selectedQuestionIds={selectedQuestionIds}
        onToggleQuestion={toggleQuestion}
      />

      <Divider>Câu hỏi đã chọn ({selectedQuestions.length})</Divider>
      <SelectedQuestionList
        isView={isView}
        selectedQuestions={selectedQuestions}
        onUpdate={handleUpdateQuestion}
        onRemove={(question: any) => toggleQuestion(question, false)}
      />
    </div>
  );
};
