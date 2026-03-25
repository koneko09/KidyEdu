import { useEffect, useMemo, useState, type FC } from 'react';
import { Avatar, Badge, Card, Empty, Progress, Spin, Statistic, Table, Tag } from 'antd';
import {
  AimOutlined,
  ArrowUpOutlined,
  BookOutlined,
  CalendarOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  FireOutlined,
  ReadOutlined,
  StarFilled,
  TeamOutlined,
  TrophyOutlined,
  UserOutlined,
} from '@ant-design/icons';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import type { TableColumnsType } from 'antd';
import dayjs from 'dayjs';
import { useAuthStore } from '@/lib/store/auth';
import { classService } from '@/api/service/class';
import { commonService } from '@/api/service/common';
import { ENDPOINTS } from '@/api/endpoint';
import { ClassListType } from '@/lib/enums/class';
import { FilterOperator, FilterType } from '@/lib/enums/filter';
import { LessonStatus } from '@/lib/enums/lesson';
import { Gender } from '@/lib/enums/status';

interface UpcomingLesson {
  key: string;
  lessonId: string;
  title: string;
  className: string;
  time: string;
  status: 'live' | 'scheduled';
}

interface RecentClass {
  key: string;
  name: string;
  ownerOrMemberInfo: string;
  progress: number;
  lastActivity: string;
}

interface DashboardData {
  /** Còn dùng cho một số nhãn tương thích; ưu tiên hasTeacherRole / hasStudentRole */
  isTeacherDashboard: boolean;
  /** Có ít nhất một lớp do user làm chủ / giáo viên */
  hasTeacherRole: boolean;
  /** Có ít nhất một lớp user tham gia với tư cách học sinh (có thể đồng thời là GV ở lớp khác) */
  hasStudentRole: boolean;
  /** Vừa dạy vừa học — giao diện chung */
  hasDualRole: boolean;
  ownerClasses: any[];
  joinedClasses: any[];
  lessons: any[];
  attendanceChartData: { week: string; present: number; late: number }[];
  upcomingLessons: UpcomingLesson[];
  recentClasses: RecentClass[];
}

const getResponseData = (response: any) => response?.data?.data ?? response?.data ?? {};

const getLessonDate = (lesson: any) =>
  lesson?.startTime ?? lesson?.scheduledDate ?? lesson?.createdDate ?? lesson?.createdAt ?? null;

const formatRelativeVN = (input?: string | null) => {
  if (!input) {
    return 'Chưa có hoạt động';
  }
  const target = dayjs(input);
  if (!target.isValid()) {
    return 'Chưa có hoạt động';
  }

  const now = dayjs();
  const diffMin = now.diff(target, 'minute');
  if (diffMin < 60) {
    return `${Math.max(diffMin, 1)} phút trước`;
  }
  const diffHour = now.diff(target, 'hour');
  if (diffHour < 24) {
    return `${diffHour} giờ trước`;
  }
  const diffDay = now.diff(target, 'day');
  if (diffDay < 7) {
    return `${diffDay} ngày trước`;
  }
  return target.format('DD/MM/YYYY');
};

const formatLessonTime = (input?: string | null) => {
  if (!input) {
    return '-';
  }
  const dt = dayjs(input);
  if (!dt.isValid()) {
    return '-';
  }
  const now = dayjs();
  if (dt.isSame(now, 'day')) {
    return `Hôm nay ${dt.format('HH:mm')}`;
  }
  if (dt.isSame(now.add(1, 'day'), 'day')) {
    return `Ngày mai ${dt.format('HH:mm')}`;
  }
  return dt.format('DD/MM HH:mm');
};

const buildAttendanceChartData = (lessons: any[]) => {
  const labels = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
  const start = dayjs().startOf('day').subtract(6, 'day');
  return Array.from({ length: 7 }).map((_, idx) => {
    const current = start.add(idx, 'day');
    const dayLessons = lessons.filter((lesson) => {
      const raw = getLessonDate(lesson);
      return raw ? dayjs(raw).isSame(current, 'day') : false;
    });
    return {
      week: labels[current.day() === 0 ? 6 : current.day() - 1],
      present: dayLessons.filter((item) => item?.status === LessonStatus.COMPLETED).length,
      late: dayLessons.filter((item) => item?.status !== LessonStatus.COMPLETED).length,
    };
  });
};

const normalizeProgress = (value: any, fallback: number) => {
  const raw = Number(value);
  if (Number.isFinite(raw)) {
    if (raw > 1) return Math.min(100, Math.max(0, Math.round(raw)));
    return Math.min(100, Math.max(0, Math.round(raw * 100)));
  }
  return fallback;
};

const FONT_KIDS = `'Nunito', sans-serif`;

/* ─── Column definitions ─────────────────────────────────── */

const lessonColumns: TableColumnsType<UpcomingLesson> = [
  {
    title: 'Buổi học',
    dataIndex: 'title',
    key: 'title',
    render: (text, record) => (
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg bg-indigo-50">
          <CalendarOutlined className="text-indigo-500 text-base" />
        </div>
        <div>
          <p className="font-medium text-gray-800 leading-tight">{text}</p>
          <p className="text-xs text-gray-400 mt-0.5">{record.className}</p>
        </div>
      </div>
    ),
  },
  {
    title: 'Thời gian',
    dataIndex: 'time',
    key: 'time',
    render: (text) => (
      <span className="flex items-center gap-1 text-gray-600 text-sm">
        <ClockCircleOutlined className="text-gray-400" />
        {text}
      </span>
    ),
  },
  {
    title: 'Trạng thái',
    dataIndex: 'status',
    key: 'status',
    render: (status: UpcomingLesson['status']) =>
      status === 'live' ? (
        <Badge
          status="processing"
          text={<span className="text-green-600 font-medium">Đang diễn ra</span>}
        />
      ) : (
        <Tag color="blue" className="rounded-full">
          Sắp diễn ra
        </Tag>
      ),
  },
];

/* ─── Page component ─────────────────────────────────────── */

export const UserDashboardPage: FC = () => {
  const currentUser = useAuthStore((state) => state.currentUser);
  const getCurrentUser = useAuthStore((state) => state.getCurrentUser);
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState<DashboardData>({
    isTeacherDashboard: false,
    hasTeacherRole: false,
    hasStudentRole: false,
    hasDualRole: false,
    ownerClasses: [],
    joinedClasses: [],
    lessons: [],
    attendanceChartData: [],
    upcomingLessons: [],
    recentClasses: [],
  });
  const displayName =
    [currentUser?.firstName, currentUser?.lastName].filter(Boolean).join(' ') ||
    currentUser?.userName ||
    'bạn';
  const teacherPronoun =
    currentUser?.gender === Gender.MALE
      ? 'thầy'
      : currentUser?.gender === Gender.FEMALE
        ? 'cô'
        : 'thầy/cô';
  const heroRoleIcon = dashboardData.hasDualRole ? (
    <AimOutlined className="text-5xl md:text-6xl text-amber-700" />
  ) : dashboardData.hasTeacherRole ? (
    <UserOutlined className="text-5xl md:text-6xl text-amber-700" />
  ) : (
    <ReadOutlined className="text-5xl md:text-6xl text-amber-700" />
  );

  useEffect(() => {
    const run = async () => {
      try {
        setLoading(true);
        const user = await getCurrentUser();

        const [ownerRes, joinRes] = await Promise.all([
          classService.getByType(ClassListType.OWNER).catch(() => ({ data: { data: [] } })),
          classService.getByType(ClassListType.JOIN).catch(() => ({ data: { data: [] } })),
        ]);

        const ownerClasses = getResponseData(ownerRes) || [];
        const joinedClasses = getResponseData(joinRes) || [];

        const hasTeacherRole =
          ownerClasses.length > 0 ||
          (Array.isArray(user?.classOwnerIds) && user.classOwnerIds.length > 0);
        const hasStudentRole = joinedClasses.length > 0;
        const hasDualRole = hasTeacherRole && hasStudentRole;

        const ownerIdSet = new Set(
          ownerClasses.filter((c: any) => c?.id).map((c: any) => String(c.id))
        );

        /** Gộp lớp dạy + lớp học (không trùng id) — GV có thể vừa dạy vừa học lớp khác */
        let focusedClasses: any[] = [];
        if (hasDualRole) {
          focusedClasses = [...ownerClasses];
          for (const jc of joinedClasses) {
            const jid = jc?.id != null ? String(jc.id) : '';
            if (jid && !ownerIdSet.has(jid)) {
              focusedClasses.push(jc);
            }
          }
        } else if (hasTeacherRole) {
          focusedClasses = ownerClasses;
        } else {
          focusedClasses = joinedClasses;
        }

        const isTeacherDashboard = hasTeacherRole;

        const classNameById = new Map(
          focusedClasses
            .filter((item: any) => item?.id)
            .map((item: any) => [String(item.id), item.className || 'Lớp học'])
        );

        const lessonResponses = await Promise.all(
          focusedClasses
            .filter((item: any) => item?.id)
            .map((item: any) =>
              commonService
                .getList(ENDPOINTS.API_LESSON, {
                  pageIndex: 1,
                  pageSize: 100,
                  filters: JSON.stringify([
                    {
                      filterFields: ['ClassId'],
                      value: item.id,
                      condition: FilterOperator.EQUALS,
                      filterType: FilterType.INPUT,
                    },
                  ]),
                })
                .catch(() => ({ data: { data: { list: [] } } }))
            )
        );

        const lessons = lessonResponses.flatMap((res) => {
          const data = getResponseData(res);
          const list = data?.list || [];
          return list.map((lesson: any) => ({
            ...lesson,
            className: classNameById.get(String(lesson?.classId)) || lesson?.className || 'Lớp học',
          }));
        });

        const now = dayjs();
        const upcomingLessons = lessons
          .filter((lesson: any) => {
            const raw = getLessonDate(lesson);
            if (!raw) return false;
            const dt = dayjs(raw);
            return lesson?.status === LessonStatus.LIVE || dt.isAfter(now.subtract(1, 'hour'));
          })
          .sort((a: any, b: any) => {
            const aDt = dayjs(getLessonDate(a) || 0).valueOf();
            const bDt = dayjs(getLessonDate(b) || 0).valueOf();
            return aDt - bDt;
          })
          .slice(0, 8)
          .map((lesson: any) => ({
            key: String(lesson?.id ?? Math.random()),
            lessonId: String(lesson?.id ?? ''),
            title: lesson?.title || 'Buổi học chưa đặt tên',
            className: lesson?.className || 'Lớp học',
            time: formatLessonTime(getLessonDate(lesson)),
            status: (lesson?.status === LessonStatus.LIVE ? 'live' : 'scheduled') as UpcomingLesson['status'],
          }));

        const recentClasses = focusedClasses.map((item: any, index: number) => {
          const classLessons = lessons.filter((lesson: any) => String(lesson?.classId) === String(item?.id));
          const completed = classLessons.filter((lesson: any) => lesson?.status === LessonStatus.COMPLETED).length;
          const progressFallback = classLessons.length > 0 ? Math.round((completed / classLessons.length) * 100) : 0;
          const latestLesson = classLessons
            .slice()
            .sort(
              (a: any, b: any) =>
                dayjs(getLessonDate(b) || 0).valueOf() - dayjs(getLessonDate(a) || 0).valueOf()
            )[0];

          const isOwnerOfThisClass =
            item?.id != null && ownerIdSet.has(String(item.id));

          return {
            key: String(item?.id ?? index),
            name: item?.className || 'Lớp học',
            ownerOrMemberInfo: isOwnerOfThisClass
              ? `${item?.memberCount ?? 0} thành viên · Bạn là giáo viên`
              : `${item?.ownerName || 'Giáo viên'} · Bạn là học sinh`,
            progress: normalizeProgress(item?.progress, progressFallback),
            lastActivity: formatRelativeVN(getLessonDate(latestLesson)),
          };
        });

        setDashboardData({
          isTeacherDashboard,
          hasTeacherRole,
          hasStudentRole,
          hasDualRole,
          ownerClasses,
          joinedClasses,
          lessons,
          attendanceChartData: buildAttendanceChartData(lessons),
          upcomingLessons,
          recentClasses,
        });
      } finally {
        setLoading(false);
      }
    };
    void run();
  }, [getCurrentUser]);

  const metrics = useMemo(() => {
    const ownerList = dashboardData.ownerClasses || [];
    const joinList = dashboardData.joinedClasses || [];
    const ownIds = new Set(ownerList.filter((c: any) => c?.id).map((c: any) => String(c.id)));
    const learnOnlyClassCount = joinList.filter((j: any) => j?.id && !ownIds.has(String(j.id))).length;
    const teachClassCount = ownerList.length;

    const mergedClassCount = dashboardData.hasDualRole
      ? ownIds.size + learnOnlyClassCount
      : dashboardData.hasTeacherRole
        ? ownerList.length
        : joinList.length;

    const liveCount = dashboardData.lessons.filter((item: any) => item?.status === LessonStatus.LIVE).length;
    const completedCount = dashboardData.lessons.filter(
      (item: any) => item?.status === LessonStatus.COMPLETED
    ).length;
    const todayCount = dashboardData.lessons.filter((item: any) => {
      const raw = getLessonDate(item);
      return raw ? dayjs(raw).isSame(dayjs(), 'day') : false;
    }).length;
    const attendanceRate =
      dashboardData.lessons.length > 0 ? Math.round((completedCount / dashboardData.lessons.length) * 100) : 0;

    return {
      totalClasses: mergedClassCount,
      teachClassCount,
      learnOnlyClassCount,
      liveCount,
      completedCount,
      todayCount,
      attendanceRate,
    };
  }, [dashboardData]);

  const classColumns: TableColumnsType<RecentClass> = useMemo(
    () => [
      {
        title: 'Lớp học',
        dataIndex: 'name',
        key: 'name',
        render: (text, record) => (
          <div className="flex items-center gap-3">
            <Avatar
              size={36}
              icon={<TeamOutlined />}
              className="bg-gradient-to-br from-purple-400 to-indigo-500 flex-shrink-0"
            />
            <div>
              <p className="font-medium text-gray-800 leading-tight">{text}</p>
              <p className="text-xs text-gray-400 mt-0.5">{record.ownerOrMemberInfo}</p>
            </div>
          </div>
        ),
      },
      {
        title: 'Tiến độ',
        dataIndex: 'progress',
        key: 'progress',
        render: (value: number) => (
          <div className="flex items-center gap-3 min-w-[140px]">
            <Progress
              percent={value}
              size="small"
              showInfo={false}
              strokeLinecap="round"
              strokeColor={value >= 70 ? '#10b981' : value >= 40 ? '#6366f1' : '#f59e0b'}
              className="flex-1"
            />
            <span
              className="text-sm font-bold text-violet-700 w-10 text-right"
              style={{ fontFamily: FONT_KIDS }}
            >
              {value}%
            </span>
          </div>
        ),
      },
      {
        title: 'Hoạt động',
        dataIndex: 'lastActivity',
        key: 'lastActivity',
        render: (text) => <span className="text-xs text-gray-400">{text}</span>,
      },
    ],
    []
  );

  return (
    <div
      className="min-h-[calc(100vh-4rem)] p-4 md:p-8 space-y-8"
      style={{
        background: 'linear-gradient(180deg, #fefce8 0%, #fef9c3 30%, #ffedd5 70%, #fce7f3 100%)',
        fontFamily: FONT_KIDS,
      }}
    >
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Greeting — thẻ vui */}
        <div
          className="rounded-3xl p-6 md:p-8 border-2 border-white/70 shadow-xl flex flex-col md:flex-row md:items-center md:justify-between gap-6"
          style={{
            background: 'linear-gradient(135deg, #ffffff 0%, #fef3c7 45%, #fde68a 100%)',
            boxShadow: '0 12px 40px rgba(251, 191, 36, 0.2)',
          }}
        >
          <div className="flex items-start gap-4">
            <span className="select-none animate-float" aria-hidden>
              {heroRoleIcon}
            </span>
            <div>
              <h1
                className="text-2xl md:text-4xl font-bold text-amber-950"
                style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 800, lineHeight: 1.2 }}
              >
                {dashboardData.hasDualRole
                  ? `Chào ${displayName}!`
                  : dashboardData.hasTeacherRole
                    ? `Chào ${teacherPronoun} ${displayName}!`
                    : `Chào bạn ${displayName}!`}
              </h1>
              <p className="text-amber-900/85 mt-2 text-base md:text-lg" style={{ fontFamily: FONT_KIDS }}>
                {dashboardData.hasDualRole
                  ? 'Bạn vừa là giáo viên ở lớp của mình, vừa là học sinh ở lớp khác — chọn việc cần làm hôm nay nhé!'
                  : dashboardData.hasTeacherRole
                    ? 'Hôm nay mình dạy lớp nào trước nhỉ?'
                    : 'Hôm nay mình học gì tiếp theo?'}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 justify-end items-center shrink-0">
            {dashboardData.hasTeacherRole && (
              <div
                className="inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 md:px-5 md:py-3 font-bold text-violet-900"
                style={{
                  background: 'linear-gradient(135deg, #ddd6fe 0%, #c4b5fd 100%)',
                  fontFamily: FONT_KIDS,
                  boxShadow: '0 4px 16px rgba(139, 92, 246, 0.25)',
                }}
              >
                <FireOutlined className="text-violet-600 text-lg" />
                Giáo viên
              </div>
            )}
            {dashboardData.hasStudentRole && (
              <div
                className="inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 md:px-5 md:py-3 font-bold text-teal-900"
                style={{
                  background: 'linear-gradient(135deg, #ccfbf1 0%, #99f6e4 100%)',
                  fontFamily: FONT_KIDS,
                  boxShadow: '0 4px 16px rgba(20, 184, 166, 0.22)',
                }}
              >
                <ReadOutlined className="text-teal-600 text-lg" />
                Học sinh
              </div>
            )}
          </div>
        </div>

        {loading ? (
          <div
            className="rounded-3xl border-2 border-dashed border-amber-300 p-16 text-center"
            style={{ background: 'rgba(255,255,255,0.6)' }}
          >
            <Spin size="large" />
            <p className="mt-4 text-amber-900 font-semibold" style={{ fontFamily: FONT_KIDS }}>
              Đang tải bảng điều khiển…
            </p>
          </div>
        ) : (
          <>
            {/* Stats — thẻ màu game */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
              <div
                className="rounded-3xl p-4 md:p-5 border-2 border-white/90 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl"
                style={{
                  background: 'linear-gradient(160deg, #eef2ff 0%, #ffffff 55%, #e0e7ff 100%)',
                  boxShadow: '0 8px 28px rgba(99, 102, 241, 0.15)',
                }}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs md:text-sm font-bold text-indigo-900/80 mb-1" style={{ fontFamily: FONT_KIDS }}>
                      <span className="inline-flex items-center gap-1.5">
                        <BookOutlined />
                        {dashboardData.hasDualRole
                          ? 'Tất cả lớp của bạn'
                          : dashboardData.hasTeacherRole
                            ? 'Lớp đang quản lý'
                            : 'Lớp đang học'}
                      </span>
                    </p>
                    <Statistic
                      value={metrics.totalClasses}
                      valueStyle={{
                        color: '#4f46e5',
                        fontSize: 'clamp(1.5rem, 4vw, 2rem)',
                        fontWeight: 800,
                        fontFamily: FONT_KIDS,
                      }}
                      suffix={<ArrowUpOutlined className="text-emerald-500 text-sm" />}
                    />
                    <p className="text-[11px] md:text-xs text-indigo-600/70 mt-1" style={{ fontFamily: FONT_KIDS }}>
                      {dashboardData.hasDualRole
                        ? `${metrics.teachClassCount} lớp bạn dạy · ${metrics.learnOnlyClassCount} lớp bạn học`
                        : 'Cập nhật liên tục'}
                    </p>
                  </div>
                  <div
                    className="p-3 rounded-2xl text-indigo-600 text-2xl shrink-0"
                    style={{ background: 'linear-gradient(145deg, #c7d2fe 0%, #a5b4fc 100%)' }}
                  >
                    <TeamOutlined />
                  </div>
                </div>
              </div>

              <div
                className="rounded-3xl p-4 md:p-5 border-2 border-white/90 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl"
                style={{
                  background: 'linear-gradient(160deg, #faf5ff 0%, #ffffff 55%, #f3e8ff 100%)',
                  boxShadow: '0 8px 28px rgba(168, 85, 247, 0.15)',
                }}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs md:text-sm font-bold text-violet-900/80 mb-1" style={{ fontFamily: FONT_KIDS }}>
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarOutlined />
                        Buổi hôm nay
                      </span>
                    </p>
                    <Statistic
                      value={metrics.todayCount}
                      valueStyle={{
                        color: '#7c3aed',
                        fontSize: 'clamp(1.5rem, 4vw, 2rem)',
                        fontWeight: 800,
                        fontFamily: FONT_KIDS,
                      }}
                    />
                    <p className="text-[11px] md:text-xs text-violet-600/70 mt-1" style={{ fontFamily: FONT_KIDS }}>
                      {metrics.liveCount} đang diễn ra
                    </p>
                  </div>
                  <div
                    className="p-3 rounded-2xl text-violet-600 text-2xl shrink-0"
                    style={{ background: 'linear-gradient(145deg, #e9d5ff 0%, #d8b4fe 100%)' }}
                  >
                    <CalendarOutlined />
                  </div>
                </div>
              </div>

              <div
                className="rounded-3xl p-4 md:p-5 border-2 border-white/90 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl"
                style={{
                  background: 'linear-gradient(160deg, #ecfdf5 0%, #ffffff 55%, #d1fae5 100%)',
                  boxShadow: '0 8px 28px rgba(16, 185, 129, 0.15)',
                }}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs md:text-sm font-bold text-emerald-900/80 mb-1" style={{ fontFamily: FONT_KIDS }}>
                      <span className="inline-flex items-center gap-1.5">
                        <CheckCircleOutlined />
                        {dashboardData.hasDualRole
                          ? 'Buổi đã hoàn thành'
                          : dashboardData.hasTeacherRole
                            ? 'Buổi đã xong'
                            : 'Đã tham gia'}
                      </span>
                    </p>
                    <Statistic
                      value={metrics.completedCount}
                      valueStyle={{
                        color: '#059669',
                        fontSize: 'clamp(1.5rem, 4vw, 2rem)',
                        fontWeight: 800,
                        fontFamily: FONT_KIDS,
                      }}
                    />
                    <p className="text-[11px] md:text-xs text-emerald-700/70 mt-1" style={{ fontFamily: FONT_KIDS }}>
                      Trên các lớp của bạn
                    </p>
                  </div>
                  <div
                    className="p-3 rounded-2xl text-emerald-600 text-2xl shrink-0"
                    style={{ background: 'linear-gradient(145deg, #a7f3d0 0%, #6ee7b7 100%)' }}
                  >
                    <CheckCircleOutlined />
                  </div>
                </div>
              </div>

              <div
                className="rounded-3xl p-4 md:p-5 border-2 border-white/90 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl"
                style={{
                  background: 'linear-gradient(160deg, #fffbeb 0%, #ffffff 55%, #fef3c7 100%)',
                  boxShadow: '0 8px 28px rgba(245, 158, 11, 0.2)',
                }}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs md:text-sm font-bold text-amber-900/80 mb-1" style={{ fontFamily: FONT_KIDS }}>
                      <span className="inline-flex items-center gap-1.5">
                        <TrophyOutlined />
                        Điểm chăm chỉ
                      </span>
                    </p>
                    <Statistic
                      value={metrics.attendanceRate}
                      suffix="%"
                      valueStyle={{
                        color: '#d97706',
                        fontSize: 'clamp(1.5rem, 4vw, 2rem)',
                        fontWeight: 800,
                        fontFamily: FONT_KIDS,
                      }}
                    />
                    <p className="text-[11px] md:text-xs text-amber-800/70 mt-1" style={{ fontFamily: FONT_KIDS }}>
                      Hoàn thành / tổng buổi
                    </p>
                  </div>
                  <div
                    className="p-3 rounded-2xl text-amber-600 text-2xl shrink-0"
                    style={{ background: 'linear-gradient(145deg, #fde68a 0%, #fcd34d 100%)' }}
                  >
                    <TrophyOutlined />
                  </div>
                </div>
              </div>
            </div>

            {/* Chart + quick progress */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <Card
                  title={
                    <span
                      className="font-bold text-indigo-900 text-base md:text-lg"
                      style={{ fontFamily: FONT_KIDS }}
                    >
                      <BookOutlined className="mr-2 text-indigo-500" />
                      Điểm danh 7 ngày qua
                    </span>
                  }
                  className="border-2 border-indigo-100 shadow-lg rounded-3xl overflow-hidden"
                  styles={{ body: { background: 'linear-gradient(180deg,#ffffff 0%,#eef2ff 100%)' } }}
                >
            {dashboardData.attendanceChartData.length ? (
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={dashboardData.attendanceChartData}>
                <defs>
                  <linearGradient id="colorPresent" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorLate" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="week" stroke="#aaa" tick={{ fontSize: 12 }} />
                <YAxis stroke="#aaa" tick={{ fontSize: 12 }} allowDecimals={false} />
                <Tooltip
                  contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb', fontSize: 12 }}
                  formatter={(value, name) => [value, name === 'present' ? 'Đúng giờ' : 'Đi muộn']}
                />
                <Area
                  type="monotone"
                  dataKey="present"
                  stroke="#6366f1"
                  strokeWidth={2}
                  fill="url(#colorPresent)"
                  name="present"
                  dot={{ r: 4, fill: '#6366f1' }}
                />
                <Area
                  type="monotone"
                  dataKey="late"
                  stroke="#f59e0b"
                  strokeWidth={2}
                  fill="url(#colorLate)"
                  name="late"
                  dot={{ r: 4, fill: '#f59e0b' }}
                />
              </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="py-8">
                <Empty
                  description={
                    <span style={{ fontFamily: FONT_KIDS }} className="text-amber-900">
                      Chưa có dữ liệu điểm danh
                    </span>
                  }
                />
              </div>
            )}
                </Card>
              </div>

              <Card
                title={
                  <span
                    className="font-bold text-amber-900 text-base md:text-lg"
                    style={{ fontFamily: FONT_KIDS }}
                  >
                    <TrophyOutlined className="mr-2 text-amber-500" />
                     Tiến độ từng lớp
                  </span>
                }
                className="border-2 border-amber-200 shadow-lg rounded-3xl overflow-hidden"
                styles={{ body: { background: 'linear-gradient(180deg,#fffbeb 0%,#ffffff 100%)' } }}
              >
                <div className="space-y-5">
                  {dashboardData.recentClasses.length ? (
                    dashboardData.recentClasses.map((cls) => (
                      <div
                        key={cls.key}
                        className="rounded-2xl p-3 border border-amber-100/80"
                        style={{ background: 'rgba(255,255,255,0.85)' }}
                      >
                        <div className="flex justify-between mb-2 gap-2">
                          <span
                            className="text-sm font-bold text-amber-950 truncate max-w-[160px]"
                            style={{ fontFamily: FONT_KIDS }}
                          >
                            {cls.name}
                          </span>
                          <span
                            className="text-sm font-black text-violet-700 shrink-0"
                            style={{ fontFamily: FONT_KIDS }}
                          >
                            {cls.progress >= 100 ? <CheckCircleOutlined className="mr-1 text-emerald-500" /> : null}
                            {cls.progress}%
                          </span>
                        </div>
                        <Progress
                          percent={cls.progress}
                          size="small"
                          showInfo={false}
                          strokeLinecap="round"
                          strokeColor={
                            cls.progress >= 70 ? '#10b981' : cls.progress >= 40 ? '#6366f1' : '#f59e0b'
                          }
                          trailColor="rgba(0,0,0,0.06)"
                        />
                      </div>
                    ))
                  ) : (
                    <Empty
                      description={
                        <span style={{ fontFamily: FONT_KIDS }} className="text-amber-900">
                          Chưa có dữ liệu lớp học
                        </span>
                      }
                    />
                  )}
                </div>
              </Card>
            </div>

            {/* Upcoming lessons */}
            <Card
              title={
                <span
                  className="font-bold text-violet-900 text-base md:text-lg"
                  style={{ fontFamily: FONT_KIDS }}
                >
                  <CalendarOutlined className="mr-2 text-violet-500" />
                  Buổi học sắp tới
                </span>
              }
              className="border-2 border-violet-100 shadow-lg rounded-3xl overflow-hidden"
              styles={{ body: { background: 'linear-gradient(180deg,#faf5ff 0%,#ffffff 100%)' } }}
            >
              <Table
                columns={lessonColumns}
                dataSource={dashboardData.upcomingLessons}
                pagination={false}
                size="middle"
                scroll={{ x: 500 }}
                className="rounded-2xl [&_.ant-table-thead>tr>th]:!bg-violet-50"
              />
            </Card>

            {/* Recent classes */}
            <Card
              title={
                <span
                  className="font-bold text-fuchsia-900 text-base md:text-lg"
                  style={{ fontFamily: FONT_KIDS }}
                >
                  <TeamOutlined className="mr-2 text-fuchsia-500" />
                  Lớp của bạn
                </span>
              }
              className="border-2 border-fuchsia-100 shadow-lg rounded-3xl overflow-hidden"
              styles={{ body: { background: 'linear-gradient(180deg,#fdf4ff 0%,#ffffff 100%)' } }}
            >
              <Table
                columns={classColumns}
                dataSource={dashboardData.recentClasses}
                pagination={false}
                size="middle"
                scroll={{ x: 500 }}
                className="rounded-2xl [&_.ant-table-thead>tr>th]:!bg-fuchsia-50"
              />
            </Card>
          </>
        )}
      </div>
    </div>
  );
};

export default UserDashboardPage;
