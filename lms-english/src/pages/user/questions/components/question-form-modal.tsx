import { useEffect, useRef } from 'react';
import { Button, Checkbox, ConfigProvider, Form, Input, Modal, Select } from 'antd';
import { CommonStatus } from '@/lib/enums/status';
import { QuestionType } from '@/lib/enums/question';
import { formTheme } from '@/theme/common-theme';
import { ensureSingleTypeAnswers, ensureTrueFalseAnswers } from '../utils';
import { DIFFICULTY_LEVEL_OPTIONS, QUESTION_TYPE_OPTIONS } from '../constant';

type QuestionFormMode = 'create' | 'edit' | 'view';

interface QuestionFormModalProps {
  open: boolean;
  mode: QuestionFormMode;
  question: any | null;
  onCancel: () => void;
  onSubmit: (payload: any) => Promise<void> | void;
}

export const QuestionFormModal = ({
  open,
  mode,
  question,
  onCancel,
  onSubmit,
}: QuestionFormModalProps) => {
  const [form] = Form.useForm();
  const questionType = Form.useWatch('type', form);
  const previousQuestionTypeRef = useRef<number | undefined>(undefined);
  const skipTypeSyncOnceRef = useRef(false);

  useEffect(() => {
    if (!open) {
      // Reset toàn bộ state nội bộ khi modal đóng
      previousQuestionTypeRef.current = undefined;
      skipTypeSyncOnceRef.current = false;
      form.resetFields();
      return;
    }

    // Hydrate dữ liệu ban đầu cho create/edit/view
    const initialValues =
      mode === 'create'
        ? {
            type: QuestionType.SINGLE,
            status: CommonStatus.ACTIVE,
            isPublic: false,
            answers: [],
          }
        : {
            ...question,
            answers: (question?.answers || []).map((answer: any) => ({
              content: answer?.content,
              isCorrect: Boolean(answer?.isCorrect),
            })),
          };

    // Bỏ qua 1 lần xử lý type-sync ngay sau setFieldsValue để tránh duplicate answers
    skipTypeSyncOnceRef.current = true;
    previousQuestionTypeRef.current = initialValues.type;
    form.resetFields();
    form.setFieldsValue(initialValues);
  }, [open, mode, question, form]);

  useEffect(() => {
    if (!open) return;

    // Lần đầu sau hydrate: chỉ bỏ qua, không mutate answers
    if (skipTypeSyncOnceRef.current) {
      skipTypeSyncOnceRef.current = false;
      return;
    }

    if (questionType === undefined) return;

    // Nếu chưa có previous type thì chỉ ghi nhận lại
    if (previousQuestionTypeRef.current === undefined) {
      previousQuestionTypeRef.current = questionType;
      return;
    }

    // Type không đổi thì không làm gì
    if (previousQuestionTypeRef.current === questionType) return;

    const previousType = previousQuestionTypeRef.current;
    const currentAnswers = form.getFieldValue('answers') || [];

    if (previousType === QuestionType.TRUE_FALSE && questionType !== QuestionType.TRUE_FALSE) {
      form.setFieldValue('answers', []);
      previousQuestionTypeRef.current = questionType;
      return;
    }

    if (
      previousType !== undefined &&
      previousType !== QuestionType.TRUE_FALSE &&
      questionType === QuestionType.TRUE_FALSE
    ) {
      form.setFieldValue('answers', ensureTrueFalseAnswers(currentAnswers));
      previousQuestionTypeRef.current = questionType;
      return;
    }

    if (questionType === QuestionType.SHORT_ANSWER) {
      form.setFieldValue(
        'answers',
        currentAnswers.map((a: any) => ({ ...a, isCorrect: true }))
      );
      previousQuestionTypeRef.current = questionType;
      return;
    }

    if (previousType === QuestionType.SHORT_ANSWER) {
      const reset = currentAnswers.map((a: any) => ({ ...a, isCorrect: false }));
      form.setFieldValue(
        'answers',
        questionType === QuestionType.SINGLE ? ensureSingleTypeAnswers(reset) : reset
      );
      previousQuestionTypeRef.current = questionType;
      return;
    }

    if (questionType === QuestionType.TRUE_FALSE) {
      form.setFieldValue('answers', ensureTrueFalseAnswers(currentAnswers));
      previousQuestionTypeRef.current = questionType;
      return;
    }

    if (questionType === QuestionType.SINGLE) {
      form.setFieldValue('answers', ensureSingleTypeAnswers(currentAnswers));
    }

    previousQuestionTypeRef.current = questionType;
  }, [questionType, form, open]);

  const handleSwitchSingle = (checked: boolean, index: number) => {
    const answers = [...(form.getFieldValue('answers') || [])];

    if (!checked) {
      answers[index] = {
        ...(answers[index] || {}),
        isCorrect: false,
      };
      form.setFieldValue('answers', answers);
      return;
    }

    const normalized = answers.map((answer, answerIndex) => ({
      ...answer,
      isCorrect: answerIndex === index,
    }));

    form.setFieldValue('answers', normalized);
  };

  const handleOk = async () => {
    if (mode === 'view') {
      onCancel();
      return;
    }

    try {
      const values = await form.validateFields();
      let answers = (values.answers || []).map((answer: any) => ({
        content: answer?.content,
        isCorrect: Boolean(answer?.isCorrect),
      }));

      if (values.type === QuestionType.SHORT_ANSWER) {
        answers = answers.map((a: any) => ({
          content: a.content?.trim().toLowerCase() ?? '',
          isCorrect: true,
        }));
      } else if (values.type === QuestionType.TRUE_FALSE) {
        answers = ensureTrueFalseAnswers(answers);
      } else if (values.type === QuestionType.SINGLE) {
        answers = ensureSingleTypeAnswers(answers);
      }
      console.log('Submitting question with payload', { ...values, answers });

      await onSubmit({
        ...values,
        isPublic: values.isPublic ?? false,
        answers,
        status: CommonStatus.ACTIVE,
      });
    } catch (error: any) {
      if (error?.errorFields) return;
    }
  };

  return (
    <Modal
      title={
        mode === 'create'
          ? 'Thêm mới câu hỏi'
          : mode === 'edit'
            ? 'Chỉnh sửa câu hỏi'
            : 'Chi tiết câu hỏi'
      }
      open={open}
      onCancel={onCancel}
      onOk={handleOk}
      width={800}
      className="!max-h-screen !overflow-y-auto !top-[10px]"
      okText={mode === 'create' ? 'Thêm mới' : mode === 'edit' ? 'Cập nhật' : 'Đóng'}
      cancelText="Hủy"
      okButtonProps={{ style: mode === 'view' ? { display: 'none' } : {} }}
    >
      <ConfigProvider theme={formTheme}>
        <Form form={form} layout="vertical" disabled={mode === 'view'}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <Form.Item
                name="content"
                label="Nội dung câu hỏi"
                rules={[{ required: true, message: 'Vui lòng nhập nội dung câu hỏi' }]}
              >
                <Input.TextArea rows={3} placeholder="Nhập nội dung câu hỏi" />
              </Form.Item>
            </div>
            <div className="md:col-span-2">
              <Form.Item
                name="explanation"
                label="Giải thích"
                rules={[{ required: true, message: 'Vui lòng nhập nội dung giải thích' }]}
              >
                <Input.TextArea rows={3} placeholder="Nhập nội dung giải thích" />
              </Form.Item>
            </div>
            <Form.Item
              name="type"
              label="Loại câu hỏi"
              rules={[{ required: true, message: 'Vui lòng chọn loại câu hỏi' }]}
            >
              <Select options={QUESTION_TYPE_OPTIONS} placeholder="Chọn loại câu hỏi" />
            </Form.Item>

            <Form.Item name="difficulty" label="Mức độ">
              <Select options={DIFFICULTY_LEVEL_OPTIONS} placeholder="Chọn mức độ" allowClear />
            </Form.Item>

            <Form.Item name="isPublic" valuePropName="checked" className="md:col-span-2">
              <Checkbox>Công khai câu hỏi để người khác có thể sử dụng</Checkbox>
            </Form.Item>

            <Form.List
              name="answers"
              rules={[
                {
                  validator: async (_, value) => {
                    const answerList = (value || []).map((answer: any) => ({
                      content: answer?.content,
                      isCorrect: Boolean(answer?.isCorrect),
                    }));

                    if (questionType === QuestionType.SHORT_ANSWER) {
                      if (answerList.length < 1) throw new Error('Vui lòng nhập ít nhất 1 đáp án');
                      return;
                    }

                    if (
                      questionType !== QuestionType.SINGLE &&
                      questionType !== QuestionType.MULTI
                    ) {
                      return;
                    }

                    if (answerList.length < 2) {
                      throw new Error('Vui lòng nhập tối thiểu 2 đáp án');
                    }

                    const hasCorrectAnswer = answerList.some((answer: any) => answer?.isCorrect);
                    if (!hasCorrectAnswer) {
                      throw new Error('Vui lòng chọn ít nhất 1 đáp án đúng');
                    }
                  },
                },
              ]}
            >
              {(fields, { add, remove }, { errors }) => (
                <div className="space-y-3 md:col-span-2">
                  {errors.length > 0 && <div className="text-red-500 text-sm ">{errors[0]}</div>}

                  {fields.map((field, index) => (
                    <div key={field.key} className="bg-gray-100 rounded p-4 space-y-2">
                      <div className="flex items-center justify-between ">
                        <strong>Câu trả lời {index + 1}</strong>
                        {mode !== 'view' && questionType !== QuestionType.TRUE_FALSE && (
                          <Button danger type="text" onClick={() => remove(field.name)}>
                            Xóa
                          </Button>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-4">
                        <Form.Item
                          name={[field.name, 'content']}
                          label="Nội dung đáp án"
                          className="flex-1"
                          rules={[{ required: true, message: 'Vui lòng nhập nội dung đáp án' }]}
                        >
                          <Input placeholder="Nhập nội dung đáp án" />
                        </Form.Item>

                        {questionType !== QuestionType.SHORT_ANSWER && (
                          <Form.Item label name={[field.name, 'isCorrect']} valuePropName="checked">
                            <Checkbox
                              disabled={questionType === QuestionType.TRUE_FALSE}
                              onChange={(event) => {
                                if (questionType === QuestionType.SINGLE) {
                                  handleSwitchSingle(event.target.checked, index);
                                }
                              }}
                            >
                              Đáp án đúng
                            </Checkbox>
                          </Form.Item>
                        )}
                      </div>
                    </div>
                  ))}
                  {mode !== 'view' && questionType !== QuestionType.TRUE_FALSE && (
                    <Button
                      type="dashed"
                      onClick={() => add({ isCorrect: questionType === QuestionType.SHORT_ANSWER })}
                      block
                    >
                      Thêm câu trả lời
                    </Button>
                  )}
                </div>
              )}
            </Form.List>
          </div>
        </Form>
      </ConfigProvider>
    </Modal>
  );
};
