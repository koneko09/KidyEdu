import { useNavigate } from 'react-router-dom';
import { Divider } from 'antd';
import { AssignmentForm } from './components/assignment-form.tsx';
import { EditorHeader } from './components/editor-header';
import { QuestionBankList } from './components/question-bank-list';
import { SelectedQuestionList } from './components/selected-question-list';
import { useAssignmentEditor } from './hooks/use-assignment-editor';

export const UserAssignmentEditorPage = () => {
  const navigate = useNavigate();
  const {
    form,
    isView,
    isCreate,
    backUrl,
    questions,
    questionTotalRow,
    questionRequest,
    selectedQuestions,
    selectedQuestionIds,
    handleSave,
    toggleQuestion,
    handleQuestionSearch,
    handleQuestionPageChange,
    handleFormValuesChange,
  } = useAssignmentEditor();

  return (
    <div className="p-6 bg-white rounded space-y-6">
      <EditorHeader
        isView={isView}
        isCreate={isCreate}
        backUrl={backUrl}
        onBack={(url) => navigate(url)}
        onSave={handleSave}
      />

      <AssignmentForm form={form} isView={isView} onValuesChange={handleFormValuesChange} />

      <Divider>Ngân hàng câu hỏi</Divider>
      <QuestionBankList
        questions={questions}
        totalRow={questionTotalRow}
        pageIndex={questionRequest.pageIndex || 1}
        pageSize={questionRequest.pageSize || 20}
        isView={isView}
        selectedQuestionIds={selectedQuestionIds}
        onToggleQuestion={toggleQuestion}
        onSearch={handleQuestionSearch}
        onPageChange={handleQuestionPageChange}
      />

      <Divider>Câu hỏi đã chọn ({selectedQuestions.length})</Divider>
      <SelectedQuestionList
        isView={isView}
        selectedQuestions={selectedQuestions}
        onRemove={(question: any) => toggleQuestion(question, false)}
      />
    </div>
  );
};
