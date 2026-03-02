import { Tag } from 'antd';

export const STATUS_COLOR_MAP: any = {
  'Xuất sắc': 'green',
  Tốt: 'blue',
  'Bình thường': 'orange',
  'Cần cải thiện': 'red',
};

export const createGradeColumns = () => [
  {
    title: 'Khóa học',
    dataIndex: 'course',
    key: 'course',
    render: (text: any) => <span className="font-medium text-gray-900">{text}</span>,
  },
  {
    title: 'Bài tập',
    dataIndex: 'assignment',
    key: 'assignment',
    render: (text: any) => <span className="text-gray-700">{text}</span>,
  },
  {
    title: 'Điểm',
    dataIndex: 'grade',
    key: 'grade',
    render: (grade: any, record: any) => (
      <div className="font-bold">
        <span className={grade >= 7 ? 'text-green-600' : 'text-orange-600'}>
          {grade}/{record.maxScore}
        </span>
      </div>
    ),
  },
  {
    title: 'Trạng thái',
    dataIndex: 'status',
    key: 'status',
    render: (status: any) => (
      <Tag color={STATUS_COLOR_MAP[status]} className="rounded-full">
        {status}
      </Tag>
    ),
  },
  {
    title: 'Ngày nộp',
    dataIndex: 'submittedDate',
    key: 'submittedDate',
    render: (date: any) => <span className="text-gray-600">{date}</span>,
  },
];

export const calculateAverageGrade = (gradeData: any[]) => {
  if (!gradeData.length) {
    return 0;
  }

  return Number(
    (gradeData.reduce((sum, grade) => sum + grade.grade, 0) / gradeData.length).toFixed(1)
  );
};
