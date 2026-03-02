import { Card, Table } from 'antd';
import type { FC } from 'react';

import {
  COURSE_GRADES_DATA,
  COURSE_PROGRESS_DATA,
  GRADE_DATA,
  COURSE_SUMMARY_DATA,
} from './constants';
import { GradesStatistics } from './components/grades-statistics';
import { GradesCharts } from './components/grades-charts';
import { GradesCourseSummary } from './components/grades-course-summary';
import { calculateAverageGrade, createGradeColumns } from './utils';

export const UserGradesPage: FC = () => {
  const columns = createGradeColumns();
  const avgGrade = calculateAverageGrade(GRADE_DATA);

  return (
    <div className="space-y-6 md:space-y-8">
      <div className="space-y-2">
        <h1 className="text-2xl md:text-4xl font-bold text-gray-900">Điểm số của tôi</h1>
        <p className="text-sm md:text-base text-gray-600">Xem điểm số và tiến độ học tập của bạn</p>
      </div>

      <GradesStatistics avgGrade={avgGrade} completedAssignments={GRADE_DATA.length} />

      <GradesCharts courseGradesData={COURSE_GRADES_DATA} progressData={COURSE_PROGRESS_DATA} />

      <Card title="Bảng điểm chi tiết" className="shadow-sm rounded-lg">
        <Table
          columns={columns}
          dataSource={GRADE_DATA}
          pagination={{
            pageSize: 10,
            showTotal: (total) => `Tổng ${total} bài tập`,
          }}
          className="rounded-lg overflow-x-auto"
          scroll={{ x: 800 }}
        />
      </Card>

      <GradesCourseSummary courseSummaryData={COURSE_SUMMARY_DATA} />
    </div>
  );
};
