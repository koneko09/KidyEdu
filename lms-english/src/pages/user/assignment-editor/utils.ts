import dayjs from 'dayjs';
import { CommonStatus } from '@/lib/enums/status';
import { AssignmentType, QuestionType } from '@/lib/enums';
import { FilterOperator, FilterType } from '@/lib/enums/filter';
import type { PaginationFilter } from '@/lib/types';

export const createBaseQuestionFilters = (currentUserId: string): PaginationFilter[] => [
  {
    filterFields: ['CreatedBy'],
    value: currentUserId,
    condition: FilterOperator.EQUALS,
    filterType: FilterType.INPUT,
  },
  {
    filterFields: ['IsPublic'],
    value: true,
    condition: FilterOperator.EQUALS,
    filterType: FilterType.CHECKBOX,
  },
];

export const createQuestionTypeFilter = (assignmentType?: any): PaginationFilter => {
  const effectiveType = assignmentType ?? AssignmentType.QUIZ;

  if (effectiveType === AssignmentType.ESSAY) {
    return {
      filterFields: ['Type'],
      value: QuestionType.TEXT,
      condition: FilterOperator.EQUALS,
      filterType: FilterType.SELECT,
    };
  }

  return {
    filterFields: ['Type'],
    value: QuestionType.TEXT,
    condition: FilterOperator.NOT_EQUALS,
    filterType: FilterType.SELECT,
  };
};

export const mapAssignmentToFormValues = (data: any): any => ({
  title: data?.title,
  type: data?.type,
  startTime: data?.startTime ? dayjs(data.startTime) : undefined,
  endTime: data?.endTime ? dayjs(data.endTime) : undefined,
  shuffleQuestion: data?.assignmentSettings?.[0]?.shuffleQuestion ?? false,
  shuffleAnswer: data?.assignmentSettings?.[0]?.shuffleAnswer ?? false,
  allowRetry: data?.assignmentSettings?.[0]?.allowRetry ?? false,
  maxAttempt: data?.assignmentSettings?.[0]?.maxAttempt,
  showAnswer: data?.assignmentSettings?.[0]?.showAnswer ?? false,
  timeLimit: data?.assignmentSettings?.[0]?.timeLimit,
});

export const sortAssignmentQuestions = (assignmentQuestions: any[]): any[] =>
  [...assignmentQuestions].sort(
    (left: any, right: any) => (left?.orderNumber || 0) - (right?.orderNumber || 0)
  );

export const mapSelectedQuestions = (questionDetailResponses: any[]): any[] =>
  questionDetailResponses
    .map((item) => ({
      id: item?.detail?.id,
      content: item?.detail?.content,
      assignmentQuestionId: item?.assignmentQuestionId,
      orderNumber: item?.orderNumber,
    }))
    .filter((item) => Boolean(item.id));

export const buildAssignmentPayload = ({
  classId,
  values,
  selectedQuestions,
  existingSettingId,
  assignmentId,
  isCreate,
}: {
  classId: string;
  values: any;
  selectedQuestions: any[];
  existingSettingId?: string;
  assignmentId?: string;
  isCreate: boolean;
}) => ({
  classId,
  title: values.title,
  type: values.type,
  startTime: values.startTime ? values.startTime.toISOString() : undefined,
  endTime: values.endTime ? values.endTime.toISOString() : undefined,
  status: CommonStatus.ACTIVE,
  assignmentQuestions: selectedQuestions.map((item, index) => ({
    id: item.assignmentQuestionId,
    questionId: item.id,
    orderNumber: index + 1,
  })),
  assignmentSettings: [
    {
      id: existingSettingId,
      assignmentId: !isCreate ? assignmentId : undefined,
      shuffleQuestion: values.shuffleQuestion ?? false,
      shuffleAnswer: values.shuffleAnswer ?? false,
      allowRetry: values.allowRetry ?? false,
      maxAttempt: values.allowRetry ? values.maxAttempt : undefined,
      showAnswer: values.showAnswer ?? false,
      timeLimit: values.timeLimit,
    },
  ],
});
