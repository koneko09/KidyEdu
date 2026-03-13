import { useEffect, useMemo, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Alert, Button, Card, Input, List, Space, Table, Typography, message } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { QuizSessionStatus } from '@/lib/enums/status';
import { buildHubUrl, signalRHub } from '@/api/service/hub';
import { HUB_ENDPOINTS } from '@/api/endpoint';
import {
  realtimeQuizService,
  type RealtimeLeaderboardItem,
  type RealtimeQuestionView,
  type RealtimeSessionView,
} from '@/api/service/realtime-quiz';

const { Title, Text } = Typography;

export const UserQuizPlayerPage = () => {
  const { sessionId } = useParams<{ sessionId: string }>();
  const navigate = useNavigate();
  const [session, setSession] = useState<RealtimeSessionView | null>(null);
  const [question, setQuestion] = useState<RealtimeQuestionView | null>(null);
  const [leaderboard, setLeaderboard] = useState<RealtimeLeaderboardItem[]>([]);
  const [participants, setParticipants] = useState<{ userId: string; fullName?: string }[]>([]);
  const [textAnswer, setTextAnswer] = useState('');
  const [loading, setLoading] = useState(false);
  const [joined, setJoined] = useState(false);

  const leaderboardColumns: ColumnsType<RealtimeLeaderboardItem> = useMemo(
    () => [
      { title: 'Hạng', dataIndex: 'rank', width: 80 },
      {
        title: 'Người chơi',
        dataIndex: 'fullName',
        render: (value: string | undefined) => value || 'Ẩn danh',
      },
      { title: 'Điểm', dataIndex: 'score' },
    ],
    []
  );

  // Auto-join when the page loads with a sessionId
  useEffect(() => {
    if (!sessionId) return;

    const joinAndLoad = async () => {
      try {
        setLoading(true);
        await realtimeQuizService.joinSession(sessionId);
        setJoined(true);

        const [questionRes, leaderboardRes] = await Promise.all([
          realtimeQuizService.getCurrentQuestion(sessionId).catch(() => null),
          realtimeQuizService.getLeaderboard(sessionId),
        ]);
        if (questionRes?.data) setQuestion(questionRes.data);
        setLeaderboard(leaderboardRes.data);

        // Infer status: if we already have a question the session is Running, otherwise Lobby
        setSession({
          sessionId,
          classId: '',
          status: questionRes?.data ? QuizSessionStatus.Running : QuizSessionStatus.Lobby,
          currentQuestionIndex: 0,
          totalQuestions: 0,
        });
        message.success('Đã tham gia phòng quiz.');
      } catch {
        message.error('Không thể tham gia phòng quiz. Vui lòng thử lại.');
      } finally {
        setLoading(false);
      }
    };

    void joinAndLoad();
  }, [sessionId]);

  // SignalR connection after joining
  useEffect(() => {
    if (!joined || !sessionId) return;

    const connection = signalRHub.createConnection(buildHubUrl(HUB_ENDPOINTS.QUIZ_SESSION));

    connection.on('QuestionStarted', (payload: { question: RealtimeQuestionView }) => {
      setQuestion(payload.question);
      setTextAnswer('');
    });

    connection.on('LeaderboardUpdated', (payload: RealtimeLeaderboardItem[]) => {
      setLeaderboard(payload);
    });

    connection.on('ParticipantJoined', (payload: { userId: string; fullName?: string }) => {
      setParticipants((prev) =>
        prev.some((p) => p.userId === payload.userId) ? prev : [...prev, payload]
      );
    });

    connection.on('SessionEnded', () => {
      message.info('Phiên quiz đã kết thúc.');
      setQuestion(null);
      setSession((prev) => (prev ? { ...prev, status: QuizSessionStatus.Ended } : prev));
    });

    connection.on('SessionStatusChanged', (payload: { sessionId: string; status: number }) => {
      if (payload.sessionId === sessionId) {
        setSession((prev) => (prev ? { ...prev, status: payload.status } : prev));
      }
    });

    connection
      .start()
      .then(() => connection.invoke('JoinSessionGroup', sessionId))
      .catch(() => {});

    return () => {
      void connection.invoke('LeaveSessionGroup', sessionId).catch(() => {});
      void connection.stop();
    };
  }, [joined, sessionId]);

  const submitChoice = async (answerId: string) => {
    if (!sessionId) return;
    try {
      setLoading(true);
      await realtimeQuizService.submitAnswer(sessionId, { selectedAnswerId: answerId });
      message.success('Đã gửi đáp án.');
    } catch {
      message.error('Gửi đáp án thất bại hoặc bạn đã nộp câu này.');
    } finally {
      setLoading(false);
    }
  };

  const submitText = async () => {
    if (!sessionId || !textAnswer.trim()) return;
    try {
      setLoading(true);
      await realtimeQuizService.submitAnswer(sessionId, { answerContent: textAnswer.trim() });
      message.success('Đã gửi đáp án.');
    } catch {
      message.error('Gửi đáp án thất bại hoặc bạn đã nộp câu này.');
    } finally {
      setLoading(false);
    }
  };

  if (!sessionId) {
    return (
      <div className="space-y-6">
        <Alert
          type="error"
          showIcon
          message="Không tìm thấy phiên quiz"
          description="Vui lòng vào từ danh sách lớp học."
        />
        <Button onClick={() => navigate(-1)}>Quay lại</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Card className="!border-0 !rounded-2xl !bg-gradient-to-r !from-emerald-500 !to-teal-500">
        <Title level={3} className="!text-white !mb-1">
          Quiz Realtime
        </Title>
        <Text className="!text-emerald-100">
          {loading && !joined ? 'Đang tham gia phòng...' : session ? `Phiên: ${sessionId}` : ''}
        </Text>
      </Card>

      {session && (
        <Alert
          type="info"
          showIcon
          message="Đã kết nối phòng"
          description={`Trạng thái phiên: ${session.status}`}
        />
      )}

      <Card title="Câu hỏi hiện tại" className="!rounded-2xl">
        {session?.status === QuizSessionStatus.Lobby && !question ? (
          <Space direction="vertical" className="w-full text-center py-4">
            <Text strong style={{ fontSize: 18 }}>
              Phòng chờ đang mở 🎉
            </Text>
            <Text type="secondary">
              Vui lòng chờ host bắt đầu quiz.
              {session.scheduledStartAt && (
                <span>
                  {' '}
                  Dự kiến bắt đầu lúc:{' '}
                  <strong>{new Date(session.scheduledStartAt).toLocaleString('vi-VN')}</strong>
                </span>
              )}
            </Text>
            {participants.length > 0 && (
              <Text type="secondary">
                {participants.length} người đã vào phòng:{' '}
                {participants.map((p) => p.fullName || 'Ẩn danh').join(', ')}
              </Text>
            )}
          </Space>
        ) : question ? (
          <Space direction="vertical" className="w-full">
            <Text strong>{question.content || 'KhÃ´ng cÃ³ ná»™i dung.'}</Text>
            <Text type="secondary">Hết hạn lúc: {question.endsAt || '-'}</Text>

            {question.type === 2 ? (
              <Space.Compact className="w-full">
                <Input
                  placeholder="Nhập đáp án"
                  value={textAnswer}
                  onChange={(event) => setTextAnswer(event.target.value)}
                />
                <Button type="primary" onClick={submitText} loading={loading}>
                  Gửi
                </Button>
              </Space.Compact>
            ) : (
              <List
                dataSource={question.answers}
                renderItem={(item) => (
                  <List.Item>
                    <Button block onClick={() => submitChoice(item.answerId)} loading={loading}>
                      {item.content || 'Không có nội dung'}
                    </Button>
                  </List.Item>
                )}
              />
            )}
          </Space>
        ) : (
          <Text type="secondary">Đang chờ host bắt đầu câu hỏi.</Text>
        )}
      </Card>

      <Card title="Leaderboard" className="!rounded-2xl">
        <Table
          rowKey="userId"
          dataSource={leaderboard}
          columns={leaderboardColumns}
          pagination={false}
        />
      </Card>
    </div>
  );
};
