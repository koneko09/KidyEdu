import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Divider, Form, Input, Modal, Select } from 'antd';
import { DIFFICULTY_LEVEL_OPTIONS } from '../questions/constant';
import { useAssignmentBuilder } from './hooks/use-assignment-builder';
import { AssignmentHeader } from './components/assignment-header';
import { AssignmentForm } from './components/assignment-form';
import { AssignmentQuestionBankList } from './components/assignment-question-bank-list';
import { AssignmentSelectedQuestionList } from './components/assignment-selected-question-list';

export const AssignmentBuilderPage = () => {
  const navigate = useNavigate();
  const [essayOpen, setEssayOpen] = useState(false);
  const [essayForm] = Form.useForm();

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
    handleUpdateQuestion,
    handleQuestionSearch,
    handleQuestionPageChange,
    addEssayQuestion,
  } = useAssignmentBuilder();

  return (
    <div className="p-6 bg-white rounded space-y-6">
      <AssignmentHeader
        isView={isView}
        isCreate={isCreate}
        backUrl={backUrl}
        onBack={(url) => navigate(url)}
        onSave={handleSave}
      />

      <AssignmentForm form={form} isView={isView} />

      <Divider>Ngân hàng câu hỏi</Divider>
      {!isView && (
        <div className="flex justify-end">
          <Button type="primary" onClick={() => setEssayOpen(true)}>
            Thêm câu tự luận mới
          </Button>
        </div>
      )}
      <AssignmentQuestionBankList
        isView={isView}
        questions={questions}
        questionTotalRow={questionTotalRow}
        questionRequest={questionRequest}
        onSearch={handleQuestionSearch}
        onPageChange={handleQuestionPageChange}
        selectedQuestionIds={selectedQuestionIds}
        onToggleQuestion={toggleQuestion}
      />

      <Divider>Câu hỏi trong bài tập ({selectedQuestions.length})</Divider>
      <AssignmentSelectedQuestionList
        isView={isView}
        selectedQuestions={selectedQuestions}
        onUpdate={handleUpdateQuestion}
        onRemove={(question: any) => toggleQuestion(question, false)}
      />

      <Modal
        title="Thêm câu tự luận vào bài tập"
        open={essayOpen}
        onCancel={() => {
          setEssayOpen(false);
          essayForm.resetFields();
        }}
        onOk={async () => {
          try {
            const values = await essayForm.validateFields();
            await addEssayQuestion(values);
            setEssayOpen(false);
            essayForm.resetFields();
          } catch {
            // handled by validators / notification
          }
        }}
        okText="Thêm vào bài tập"
        cancelText="Hủy"
      >
        <Form form={essayForm} layout="vertical" initialValues={{ difficulty: 0 }}>
          <Form.Item
            name="content"
            label="Nội dung câu tự luận"
            rules={[{ required: true, message: 'Vui lòng nhập nội dung câu hỏi' }]}
          >
            <Input.TextArea rows={4} placeholder="Nhập câu hỏi tự luận..." />
          </Form.Item>
          <Form.Item name="explanation" label="Gợi ý đáp án (tuỳ chọn)">
            <Input.TextArea rows={2} placeholder="Nhập gợi ý đáp án..." />
          </Form.Item>
          <Form.Item name="difficulty" label="Mức độ">
            <Select options={DIFFICULTY_LEVEL_OPTIONS} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default AssignmentBuilderPage;
