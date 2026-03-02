export const ASSIGNMENTS_DATA = [
  {
    key: '1',
    title: 'Writing Paragraph',
    course: 'English A1',
    teacher: 'Nguyễn Văn A',
    dueDate: '2025-02-05',
    status: 'Đã nộp',
    score: '85',
    submissionDate: '2025-02-04',
  },
  {
    key: '2',
    title: 'Speaking Practice',
    course: 'English A1',
    teacher: 'Nguyễn Văn A',
    dueDate: '2025-02-10',
    status: 'Chưa nộp',
    score: null,
    submissionDate: null,
  },
  {
    key: '3',
    title: 'Grammar Exercise',
    course: 'English A2',
    teacher: 'Trần Thị B',
    dueDate: '2025-02-08',
    status: 'Đã nộp',
    score: '92',
    submissionDate: '2025-02-06',
  },
  {
    key: '4',
    title: 'Listening Comprehension',
    course: 'English A2',
    teacher: 'Trần Thị B',
    dueDate: '2025-02-12',
    status: 'Chưa nộp',
    score: null,
    submissionDate: null,
  },
];

export const ASSIGNMENT_STATUS_COLORS = {
  'Đã nộp': 'green',
  'Chưa nộp': 'red',
  'Điểm yêu cầu': 'orange',
};

export const STATUS_FILTER_OPTIONS = [
  { label: 'Tất cả trạng thái', value: 'all' },
  { label: 'Chưa nộp', value: 'pending' },
  { label: 'Đã nộp', value: 'submitted' },
  { label: 'Cần điểm', value: 'graded' },
];
