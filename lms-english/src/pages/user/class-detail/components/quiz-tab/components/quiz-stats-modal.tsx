import { useEffect, useMemo, useState, type FC } from 'react';
import { Modal, Table, Tag, Progress, Statistic, Card } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { TrophyOutlined, CheckCircleOutlined, ClockCircleOutlined, TeamOutlined } from '@ant-design/icons';
import { realtimeQuizService, type RealtimeLeaderboardItem } from '@/api/service/realtime-quiz';

interface QuizStatsModalProps {
  open: boolean;
  onClose: () => void;
  sessionId: string | null;
  sessionTitle?: string;
  /** user IDs to exclude (e.g. class owner / teachers) */
  excludeUserIds?: string[];
}

export const QuizStatsModal: FC<QuizStatsModalProps> = ({
  open,
  onClose,
  sessionId,
  sessionTitle,
  excludeUserIds = [],
}) => {
  const [leaderboard, setLeaderboard] = useState<RealtimeLeaderboardItem[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open || !sessionId) return;
    const fetchStats = async () => {
      try {
        setLoading(true);
        const res = await realtimeQuizService.getLeaderboard(sessionId);
        const raw: any = res?.data;
        const list: RealtimeLeaderboardItem[] = Array.isArray(raw)
          ? raw
          : Array.isArray(raw?.data)
            ? raw.data
            : [];
        setLeaderboard(list);
      } catch {
        setLeaderboard([]);
      } finally {
        setLoading(false);
      }
    };
    void fetchStats();
  }, [open, sessionId]);

  const excludeSet = useMemo(
    () => new Set((excludeUserIds || []).map((id) => String(id).toLowerCase())),
    [excludeUserIds]
  );
  const safeLeaderboard = useMemo(() => {
    const raw = Array.isArray(leaderboard) ? leaderboard : [];
    const filtered = raw.filter((p) => !excludeSet.has(String(p?.userId ?? '').toLowerCase()));
    return filtered
      .sort((a, b) => (b?.score ?? 0) - (a?.score ?? 0))
      .map((p, i) => ({ ...p, rank: i + 1 }));
  }, [leaderboard, excludeSet]);
  const totalPlayers = safeLeaderboard.length;
  const avgScore = totalPlayers > 0
    ? Math.round(safeLeaderboard.reduce((sum, p) => sum + p.score, 0) / totalPlayers)
    : 0;
  const avgCorrect = totalPlayers > 0
    ? Math.round(safeLeaderboard.reduce((sum, p) => sum + p.correctCount, 0) / totalPlayers)
    : 0;
  const topScore =
    safeLeaderboard.length > 0
      ? Math.max(0, ...safeLeaderboard.map((p) => p.score))
      : 0;

  const columns: ColumnsType<RealtimeLeaderboardItem> = [
    {
      title: 'Hạng',
      dataIndex: 'rank',
      width: 70,
      align: 'center',
      render: (rank: number) => {
        if (rank === 1) return <Tag color="gold" className="font-bold">1</Tag>;
        if (rank === 2) return <Tag color="default" className="font-bold">2</Tag>;
        if (rank === 3) return <Tag color="orange" className="font-bold">3</Tag>;
        return <span className="text-gray-500">{rank}</span>;
      },
    },
    {
      title: 'Học sinh',
      dataIndex: 'fullName',
      render: (name: string) => <span className="font-medium">{name || 'Ẩn danh'}</span>,
    },
    {
      title: 'Điểm',
      dataIndex: 'score',
      width: 100,
      align: 'right',
      sorter: (a, b) => a.score - b.score,
      render: (score: number) => <span className="font-bold text-indigo-600">{score}</span>,
    },
    {
      title: 'Số câu đúng',
      dataIndex: 'correctCount',
      width: 120,
      align: 'center',
      render: (count: number) => (
        <Tag color="green" icon={<CheckCircleOutlined />}>{count}</Tag>
      ),
    },
    {
      title: 'Streak cao nhất',
      dataIndex: 'streak',
      width: 130,
      align: 'center',
      render: (streak: number) => (
        streak > 0 ? <Tag color="volcano">{streak}x</Tag> : <span className="text-gray-400">-</span>
      ),
    },
    {
      title: 'Tiến độ',
      key: 'progress',
      width: 150,
      render: (_: unknown, record: RealtimeLeaderboardItem) => {
        const percent = topScore > 0 ? Math.round((record.score / topScore) * 100) : 0;
        return (
          <Progress
            percent={percent}
            size="small"
            showInfo={false}
            strokeColor={percent >= 80 ? '#52c41a' : percent >= 50 ? '#6366f1' : '#faad14'}
          />
        );
      },
    },
  ];

  return (
    <Modal
      open={open}
      onCancel={onClose}
      title={`Thống kê điểm: ${sessionTitle || 'Quiz'}`}
      width={900}
      footer={null}
      destroyOnClose
    >
      {/* Summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card className="text-center !rounded-xl">
          <Statistic
            title={<span className="text-xs"><TeamOutlined /> Số người chơi</span>}
            value={totalPlayers}
            valueStyle={{ color: '#6366f1', fontWeight: 700 }}
          />
        </Card>
        <Card className="text-center !rounded-xl">
          <Statistic
            title={<span className="text-xs"><TrophyOutlined /> Điểm cao nhất</span>}
            value={topScore}
            valueStyle={{ color: '#f59e0b', fontWeight: 700 }}
          />
        </Card>
        <Card className="text-center !rounded-xl">
          <Statistic
            title={<span className="text-xs"><ClockCircleOutlined /> Điểm TB</span>}
            value={avgScore}
            valueStyle={{ color: '#10b981', fontWeight: 700 }}
          />
        </Card>
        <Card className="text-center !rounded-xl">
          <Statistic
            title={<span className="text-xs"><CheckCircleOutlined /> Câu đúng TB</span>}
            value={avgCorrect}
            valueStyle={{ color: '#8b5cf6', fontWeight: 700 }}
          />
        </Card>
      </div>

      {/* Leaderboard table */}
      <Table
        rowKey="userId"
        columns={columns}
        dataSource={safeLeaderboard}
        loading={loading}
        pagination={false}
        size="middle"
        className="rounded-lg"
      />
    </Modal>
  );
};
