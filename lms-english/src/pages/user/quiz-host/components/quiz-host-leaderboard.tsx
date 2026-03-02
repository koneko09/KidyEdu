import { Card, Table } from 'antd';

export function QuizHostLeaderboard({ leaderboard, leaderboardColumns }: any) {
  return (
    <Card title="5. Leaderboard" className="!rounded-2xl">
      <Table
        rowKey="userId"
        dataSource={leaderboard}
        columns={leaderboardColumns}
        pagination={false}
      />
    </Card>
  );
}
