import { DifficultyLevel, FilterType, QuestionType } from '@/lib/enums';
import type { PaginationFilter } from '@/lib/types';

export const QUESTION_TYPE_OPTIONS = [
  { value: QuestionType.SINGLE, label: 'Một đáp án' },
  { value: QuestionType.MULTI, label: 'Nhiều đáp án' },
  { value: QuestionType.SHORT_ANSWER, label: 'Điền đáp án ngắn' },
  { value: QuestionType.TRUE_FALSE, label: 'Đúng / Sai' },
];

export const DIFFICULTY_LEVEL_OPTIONS = [
  { value: DifficultyLevel.BEGINNER, label: 'Cơ bản' },
  {
    value: DifficultyLevel.INTERMEDIATE,
    label: 'Trung bình',
  },
  { value: DifficultyLevel.ADVANCED, label: 'Nâng cao' },
];

export const QuestionTypeMeta: Record<string, any> = {
  [QuestionType.SINGLE]: {
    key: QuestionType.SINGLE,
    text: 'Chọn một đáp án',
    color: 'blue',
  },
  [QuestionType.MULTI]: {
    key: QuestionType.MULTI,
    text: 'Chọn nhiều đáp án',
    color: 'purple',
  },
  [QuestionType.SHORT_ANSWER]: {
    key: QuestionType.SHORT_ANSWER,
    text: 'Điền đáp án ngắn',
    color: 'green',
  },
  [QuestionType.TRUE_FALSE]: {
    key: QuestionType.TRUE_FALSE,
    text: 'Đúng / Sai',
    color: 'orange',
  },
};

export const DifficultyLevelMeta: Record<string, any> = {
  [DifficultyLevel.BEGINNER]: {
    key: DifficultyLevel.BEGINNER,
    text: 'Cơ bản',
    color: 'green',
  },
  [DifficultyLevel.INTERMEDIATE]: {
    key: DifficultyLevel.INTERMEDIATE,
    text: 'Trung bình',
    color: 'gold',
  },
  [DifficultyLevel.ADVANCED]: {
    key: DifficultyLevel.ADVANCED,
    text: 'Nâng cao',
    color: 'red',
  },
};

export const filters: PaginationFilter[] = [
  {
    filterFields: ['Content'],
    condition: '==',
    filterType: FilterType.INPUT,
    title: 'Tìm kiếm',
    placeholder: 'Nhập nội dung câu hỏi...',
    className: 'w-[350px]',
  },
];
