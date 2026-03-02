export const COURSE_GRADES_DATA = [
  { name: 'English A1', grade: 8.5, max: 10 },
  { name: 'English A2', grade: 7.8, max: 10 },
  { name: 'English B1', grade: 9.0, max: 10 },
];

export const COURSE_PROGRESS_DATA = [
  { course: 'English A1', completed: 13, total: 20, percent: 65 },
  { course: 'English A2', completed: 11, total: 25, percent: 44 },
  { course: 'English B1', completed: 30, total: 30, percent: 100 },
];

export const GRADE_DATA = [
  {
    key: '1',
    course: 'English A1',
    assignment: 'Writing Paragraph',
    grade: 85,
    maxScore: 100,
    status: 'Tốt',
    submittedDate: '2025-02-04',
  },
  {
    key: '2',
    course: 'English A1',
    assignment: 'Listening Test 1',
    grade: 92,
    maxScore: 100,
    status: 'Xuất sắc',
    submittedDate: '2025-02-02',
  },
  {
    key: '3',
    course: 'English A2',
    assignment: 'Grammar Exercise',
    grade: 78,
    maxScore: 100,
    status: 'Bình thường',
    submittedDate: '2025-02-06',
  },
  {
    key: '4',
    course: 'English B1',
    assignment: 'Presentation',
    grade: 90,
    maxScore: 100,
    status: 'Xuất sắc',
    submittedDate: '2025-01-30',
  },
];

export const COURSE_SUMMARY_DATA = [
  {
    title: 'English A1',
    avg: '8.5/10',
    submitted: '13/20',
    badgeStatus: 'success',
    badgeText: 'Đang học',
    cardClass: 'bg-blue-50 border-blue-200',
    avgClass: 'text-blue-600',
    submitClass: 'text-green-600',
  },
  {
    title: 'English A2',
    avg: '7.8/10',
    submitted: '11/25',
    badgeStatus: 'processing',
    badgeText: 'Đang học',
    cardClass: 'bg-orange-50 border-orange-200',
    avgClass: 'text-orange-600',
    submitClass: 'text-yellow-600',
  },
  {
    title: 'English B1',
    avg: '9.0/10',
    submitted: '30/30',
    badgeStatus: 'success',
    badgeText: 'Hoàn thành',
    cardClass: 'bg-green-50 border-green-200',
    avgClass: 'text-green-600',
    submitClass: 'text-green-600',
  },
];
