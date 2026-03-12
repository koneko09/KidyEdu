import { Button, Form, Input, Select, Switch } from 'antd';
import type { ColumnType } from 'antd/es/table';
import { useEffect, useRef } from 'react';
import { BaseDataTable } from '@/components/base-data-table';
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
import { ensureSingleTypeAnswers, ensureTrueFalseAnswers } from '@/pages/user/questions/utils';

const QuestionFormFields = ({ mode }: { mode: 'create' | 'edit' | 'view' }) => {
  const form = Form.useFormInstance();
  const questionType = Form.useWatch('type', form);
  const previousQuestionTypeRef = useRef<number | undefined>(undefined);
  const skipTypeSyncOnceRef = useRef(false);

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

    skipTypeSyncOnceRef.current = true;
    previousQuestionTypeRef.current = form.getFieldValue('type');
  }, [form, mode]);

  useEffect(() => {
    if (skipTypeSyncOnceRef.current) {
      skipTypeSyncOnceRef.current = false;
      return;
    }

    if (questionType === undefined) return;

    if (previousQuestionTypeRef.current === undefined) {
      previousQuestionTypeRef.current = questionType;
      return;
    }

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
  }, [form, questionType]);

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
            {mode !== 'view' && questionType !== QuestionType.TRUE_FALSE && (
              <Button
                type="dashed"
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
    </div>
  );
};

export const AdminQuestionsPage = () => {
  const formContent = (_record: any, mode: 'create' | 'edit' | 'view') => (
    <QuestionFormFields mode={mode} />
  );

  return (
    <div className="p-6 bg-white rounded shadow">
      <h1 className="text-2xl font-bold mb-6">Quản lý câu hỏi</h1>
      <BaseDataTable
        tableName="câu hỏi"
        apiUrl={ENDPOINTS.API_ADMIN_QUESTION}
        columns={columns}
        filters={filters}
        formContent={formContent}
        formWidth={900}
        visibleCreate={true}
        visibleEdit={true}
        visibleDelete={true}
        visibleView={true}
        initialPaginationRequest={{
          pageIndex: 1,
          pageSize: 20,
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
    className: 'w-[350px]',
  },
];
