import { useEffect, useRef, useCallback } from 'react';
import { Button, Form, Input, Select, Switch } from 'antd';
import type { ColumnType } from 'antd/es/table';
import { BaseDataTable } from '@/components/base-data-table';
import { FileInput } from '@/components';
import { ENDPOINTS } from '@/api/endpoint';
import type { PaginationFilter } from '@/lib/types';
import { FilterType } from '@/lib/enums/filter';
import { CommonStatus } from '@/lib/enums/status';
import {
  DifficultyLevelMeta,
  QUESTION_TYPE_OPTIONS,
  DIFFICULTY_LEVEL_OPTIONS,
  QuestionTypeMeta,
} from '@/pages/user/questions/constant';
import { QuestionType } from '@/lib/enums/question';
import { convertToFormData } from '@/lib/utils/common';
import { questionService } from '@/api/service';
import { useAdminQuestionForm } from './hooks/use-admin-question-form';

function buildAdminQuestionPayload(
  values: any,
  filesPayload: ReturnType<ReturnType<typeof useAdminQuestionForm>['getFilesPayload']>
): FormData | Record<string, any> {
  const { imageFile, audioFile, videoFile, removeImageFile, removeAudioFile, removeVideoFile } =
    filesPayload;
  const { answers, ...rest } = values;
  const formData = convertToFormData({ ...rest, answers }, (key, value, fd) => {
    if (key === 'answers') {
      (value || []).forEach((answer: any, index: number) => {
        fd.append(`answers[${index}].content`, String(answer.content ?? ''));
        fd.append(`answers[${index}].isCorrect`, String(answer.isCorrect ?? false));
      });
      return true;
    }
    return false;
  });

  if (imageFile) formData.append('imageFile', imageFile);
  else if (removeImageFile) formData.append('removeImageFile', 'true');

  if (audioFile) formData.append('audioFile', audioFile);
  else if (removeAudioFile) formData.append('removeAudioFile', 'true');

  if (videoFile) formData.append('videoFile', videoFile);
  else if (removeVideoFile) formData.append('removeVideoFile', 'true');

  return formData;
}

interface QuestionFormFieldsProps {
  mode: 'create' | 'edit' | 'view';
  record?: any;
  onGetFilesPayload: (getter: () => any) => void;
}

const QuestionFormFields = ({ mode, record, onGetFilesPayload }: QuestionFormFieldsProps) => {
  const form = Form.useFormInstance();
  const { questionType, handleSwitchSingle, setFile, getFilesPayload } = useAdminQuestionForm(
    form,
    mode,
    record
  );

  // Keep the parent's getter reference up to date on every render
  useEffect(() => {
    onGetFilesPayload(getFilesPayload);
  });

  useEffect(() => {
    if (mode === 'create') {
      const values = form.getFieldsValue();
      if (values?.type === undefined) {
        form.setFieldsValue({
          type: QuestionType.SINGLE,
          status: CommonStatus.ACTIVE,
          isPublic: true,
          answers: [],
        });
      }
    }
  }, [form, mode]);

  return (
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

      <Form.Item name="isPublic" label="Công khai" valuePropName="checked">
        <Switch checkedChildren="Công khai" unCheckedChildren="Riêng tư" />
      </Form.Item>

      <Form.Item name="status" hidden>
        <Input />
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

              if (questionType !== QuestionType.SINGLE && questionType !== QuestionType.MULTI) {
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
                    <Form.Item
                      label="Đáp án đúng"
                      name={[field.name, 'isCorrect']}
                      valuePropName="checked"
                    >
                      <Switch
                        checkedChildren="Đúng"
                        unCheckedChildren="Sai"
                        disabled={questionType === QuestionType.TRUE_FALSE}
                        onChange={(checked) => {
                          if (questionType === QuestionType.SINGLE) {
                            handleSwitchSingle(checked, index);
                          }
                        }}
                      />
                    </Form.Item>
                  )}
                </div>
              </div>
            ))}
            {questionType !== QuestionType.TRUE_FALSE && (
              <Button
                type="dashed"
                disabled={mode === 'view'}
                onClick={() =>
                  add({ isCorrect: questionType === QuestionType.SHORT_ANSWER ? true : false })
                }
                block
              >
                Thêm câu trả lời
              </Button>
            )}
          </div>
        )}
      </Form.List>

      {/* Media */}
      <div className="md:col-span-2 border-t pt-4 mt-2">
        <p className="font-medium mb-3 text-gray-700">Phương tiện</p>
        <div className="grid grid-cols-1 gap-4">
          <div>
            <p className="text-sm font-medium text-gray-600 mb-4">Hình ảnh</p>
            <FileInput
              accept="image/*"
              currentUrl={record?.imageUrl}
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
              currentUrl={record?.audioUrl}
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
              currentUrl={record?.videoUrl}
              onFileChange={(f) => setFile('video', f)}
              disabled={mode === 'view'}
              hint="MP4, WEBM, MOV (Tối đa 50MB)"
              maxSizeMB={50}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export const AdminQuestionsPage = () => {
  const filesPayloadGetterRef = useRef<() => any>(() => ({}));

  const handleFilesPayloadReady = useCallback((getter: () => any) => {
    filesPayloadGetterRef.current = getter;
  }, []);

  return (
    <div className="p-6 bg-white rounded shadow">
      <h1 className="text-2xl font-bold mb-6">Quản lý câu hỏi</h1>
      <BaseDataTable
        tableName="câu hỏi"
        apiUrl={ENDPOINTS.API_ADMIN_QUESTION}
        service={questionService}
        columns={columns}
        filters={filters}
        formContent={(record, mode) => (
          <QuestionFormFields
            mode={mode}
            record={record}
            onGetFilesPayload={handleFilesPayloadReady}
          />
        )}
        formWidth={900}
        visibleCreate={true}
        visibleEdit={true}
        visibleDelete={true}
        visibleView={true}
        initialPaginationRequest={{
          pageIndex: 1,
          pageSize: 20,
        }}
        transformBeforeSubmit={(values) => {
          const filesPayload = filesPayloadGetterRef.current();
          return buildAdminQuestionPayload(values, filesPayload);
        }}
      />
    </div>
  );
};

const columns: ColumnType<any>[] = [
  {
    title: 'Nội dung',
    dataIndex: 'content',
    key: 'content',
    width: 340,
    ellipsis: true,
  },
  {
    title: 'Loại',
    dataIndex: 'type',
    key: 'type',
    width: 180,
    render: (value: number) => QuestionTypeMeta[value]?.text || '-',
  },
  {
    title: 'Mức độ',
    dataIndex: 'difficulty',
    key: 'difficulty',
    width: 140,
    render: (value: number) => DifficultyLevelMeta[value]?.text || '-',
  },
  {
    title: 'Công khai',
    dataIndex: 'isPublic',
    key: 'isPublic',
    width: 120,
    render: (value: boolean) => (value ? 'Có' : 'Không'),
  },
  {
    title: 'Trạng thái',
    dataIndex: 'status',
    key: 'status',
    width: 120,
    render: (value: number) => (value === CommonStatus.ACTIVE ? 'Hoạt động' : 'Ngừng hoạt động'),
  },
];

const filters: PaginationFilter[] = [
  {
    filterFields: ['Content'],
    condition: '==',
    filterType: FilterType.INPUT,
    title: 'Tìm kiếm',
    placeholder: 'Nhập nội dung câu hỏi...',
    className: 'w-[300px]',
  },
  {
    filterFields: ['Type'],
    condition: '==',
    filterType: FilterType.SELECT,
    title: 'Loại câu hỏi',
    placeholder: 'Tất cả loại',
    options: QUESTION_TYPE_OPTIONS,
    allowClear: true,
    className: 'w-[180px]',
  },
  {
    filterFields: ['Difficulty'],
    condition: '==',
    filterType: FilterType.SELECT,
    title: 'Mức độ',
    placeholder: 'Tất cả mức độ',
    options: DIFFICULTY_LEVEL_OPTIONS,
    allowClear: true,
    className: 'w-[160px]',
  },
  {
    filterFields: ['Status'],
    condition: '==',
    filterType: FilterType.SELECT,
    title: 'Trạng thái',
    placeholder: 'Tất cả',
    options: [
      { label: 'Hoạt động', value: CommonStatus.ACTIVE },
      { label: 'Ngừng hoạt động', value: CommonStatus.INACTIVE },
    ],
    allowClear: true,
    className: 'w-[180px]',
  },
];
