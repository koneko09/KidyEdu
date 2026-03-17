import { Button, Checkbox, ConfigProvider, Form, Input, Modal, Select } from 'antd';
import { QuestionType } from '@/lib/enums/question';
import { formTheme } from '@/theme/common-theme';
import { DIFFICULTY_LEVEL_OPTIONS, QUESTION_TYPE_OPTIONS } from '../constant';
import { useQuestionFormModal } from '../hooks/use-question-form-modal';
import { FileInput } from '@/components';
import { getMinioUrl } from '@/lib/utils/minio';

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
  const { form, questionType, handleSwitchSingle, handleOk, onValuesChange, setFile } =
    useQuestionFormModal({ mode, question, onCancel, onSubmit });

  return (
    <Modal
      title={
        mode === 'create'
          ? 'Thêm mới câu hỏi'
          : mode === 'edit'
            ? 'Chỉnh sửa câu hỏi'
            : 'Chi tiết câu hỏi'
      }
      destroyOnHidden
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
        <Form
          form={form}
          layout="vertical"
          disabled={mode === 'view'}
          onValuesChange={onValuesChange}
        >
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
              <Form.Item name="explanation" label="Giải thích">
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
                        {questionType !== QuestionType.TRUE_FALSE && (
                          <Button
                            danger
                            type="text"
                            disabled={mode === 'view'}
                            onClick={() => remove(field.name)}
                          >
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
                  {questionType !== QuestionType.TRUE_FALSE && (
                    <Button
                      type="dashed"
                      disabled={mode === 'view'}
                      onClick={() => add({ isCorrect: questionType === QuestionType.SHORT_ANSWER })}
                      block
                    >
                      Thêm câu trả lời
                    </Button>
                  )}
                </div>
              )}
            </Form.List>

            {/* Media */}
            <div className="md:col-span-2 border-t border-gray-100 pt-4 mt-2">
              <p className="font-medium mb-3 text-gray-700">Phương tiện</p>
              <div className="grid grid-cols-1  gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-4">Hình ảnh</p>
                  <FileInput
                    accept="image/*"
                    currentUrl={question?.imageUrl ? getMinioUrl(question.imageUrl) : undefined}
                    onFileChange={(f) => setFile('image', f)}
                    disabled={mode === 'view'}
                    hint="PNG, JPG, GIF, WEBP (Tối đa 10MB)"
                    maxSizeMB={10}
                  />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-4">Audio</p>
                  <FileInput
                    accept="audio/*"
                    currentUrl={question?.audioUrl ? getMinioUrl(question.audioUrl) : undefined}
                    onFileChange={(f) => setFile('audio', f)}
                    disabled={mode === 'view'}
                    hint="MP3, WAV, OGG (Tối đa 20MB)"
                    maxSizeMB={20}
                  />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-4">Video</p>
                  <FileInput
                    accept="video/*"
                    currentUrl={question?.videoUrl ? getMinioUrl(question.videoUrl) : undefined}
                    onFileChange={(f) => setFile('video', f)}
                    disabled={mode === 'view'}
                    hint="MP4, WEBM, MOV (Tối đa 50MB)"
                    maxSizeMB={50}
                  />
                </div>
              </div>
            </div>
          </div>
        </Form>
      </ConfigProvider>
    </Modal>
  );
};
