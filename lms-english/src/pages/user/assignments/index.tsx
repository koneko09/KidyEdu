import { Card, Input, Select, Table } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import type { FC } from 'react';
import { STATUS_FILTER_OPTIONS } from './constants';
import { buildAssignmentColumns } from './utils';
import { useUserAssignments } from './hooks/use-user-assignments';
import { AssignmentStats } from './components/assignment-stats';

export const UserAssignments: FC = () => {
  const { data, searchText, filterStatus, setSearchText, setFilterStatus, stats } =
    useUserAssignments();

  const columns = buildAssignmentColumns();

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl md:text-4xl font-bold text-gray-900">Bài tập của tôi</h1>
        <p className="text-sm md:text-base text-gray-600">Theo dõi và nộp bài tập của bạn</p>
      </div>

      <AssignmentStats stats={stats} />

      <Card className="border-0 bg-white/80 backdrop-blur-sm shadow-sm rounded-xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <Input
            prefix={<SearchOutlined />}
            placeholder="Tìm kiếm bài tập..."
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
            size="large"
            className="rounded-lg"
          />
          <Select
            value={filterStatus}
            onChange={setFilterStatus}
            options={STATUS_FILTER_OPTIONS}
            size="large"
          />
        </div>

        <Table
          columns={columns}
          dataSource={data}
          pagination={{
            pageSize: 10,
            showTotal: (total) => `Tổng ${total} bài tập`,
            showQuickJumper: true,
          }}
          className="rounded-lg overflow-hidden"
        />
      </Card>
    </div>
  );
};
