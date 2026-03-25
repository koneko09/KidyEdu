import { createBrowserRouter, Navigate } from 'react-router-dom';
import { LandingPage } from '@/pages/guest/landing';
import { AboutPage } from '@/pages/guest/about';
import { GuestPricingPage } from '@/pages/guest/pricing';
import { ContactPage } from '@/pages/guest/contact';
import { LoginPage } from '@/pages/auth/login';
import { RegisterPage } from '@/pages/auth/register';
import LogoutPage from '@/pages/auth/logout';
import AdminLayout from '@/layouts/admin-layout';
import { AdminDashboard } from '@/pages/admin/dashboard';
import { AdminSettingsPage } from '@/pages/admin/settings';
import { AdminUsersPage } from '@/pages/admin/users';
import { AdminRolesPage } from '@/pages/admin/roles';
import { AdminTopicsPage } from '@/pages/admin/topics';
import { AdminClassRolesPage } from '@/pages/admin/class-roles';
import { AdminActionLogsPage } from '@/pages/admin/action-logs';
import { AdminSubscriptionPlansPage } from '@/pages/admin/subscription-plans';
import { AdminMenuPage } from '@/pages/admin/menu';
import { AdminQuestionsPage } from '@/pages/admin/questions';
import { AdminModulesPage } from '@/pages/admin/modules';
import { AdminBadgesPage } from '@/pages/admin/badges';
import { AdminClassesPage } from '@/pages/admin/classes';
import { AdminPaymentsPage } from '@/pages/admin/payments';
import { ProfilePage } from '@/pages/profile';
import { UserMyCourses } from '@/pages/user/my-courses';
import { UserClassesPage } from '@/pages/user/classes/index';
import { UserClassDetailPage } from '@/pages/user/class-detail';
import { UserAssignments } from '@/pages/user/assignments/index';
import { UserGradesPage } from '@/pages/user/grades/index';
import { UserQuizHostPage } from '@/pages/user/quiz-host/index';
import { UserQuizPlayerPage } from '@/pages/user/quiz-player';
import { UserQuizResultsPage } from '@/pages/user/quiz-results';
import { UserQuestionsPage } from '@/pages/user/questions';
import { UserQuizEditorPage } from '@/pages/user/quiz-editor';
import { AssignmentBuilderPage } from '@/pages/user/assignment-builder';
import { UserMeetingPage } from '@/pages/user/meeting';
import { UserDashboardPage } from '@/pages/user/dashboard';
import { NotFoundPage, UnauthorizedPage } from '@/pages/error';
import { classDetailLoader, createProtectedLoader, meetingLessonLoader } from './loaders';
import UserLayout from '@/layouts/user-layout';
// Note: old root-level pages were removed; admin-specific pages are imported above

export const router = createBrowserRouter([
  // Guest Routes
  {
    path: '/',
    element: <LandingPage />,
  },
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/register',
    element: <RegisterPage />,
  },
  {
    path: '/about',
    element: <AboutPage />,
  },
  {
    path: '/pricing',
    element: <GuestPricingPage />,
  },
  {
    path: '/contact',
    element: <ContactPage />,
  },

  {
    path: '/logout',
    element: <LogoutPage />,
  },

  // Error Routes
  {
    path: '/unauthorized',
    element: <UnauthorizedPage />,
  },
  {
    path: '/not-found',
    element: <NotFoundPage />,
  },

  // Admin Routes
  {
    path: '/admin',
    loader: createProtectedLoader('admin'),
    element: <AdminLayout />,
    children: [
      {
        index: true,
        element: <Navigate to="/admin/dashboard" replace />,
      },
      {
        path: 'dashboard',
        element: <AdminDashboard />,
      },
      {
        path: 'users',
        element: <AdminUsersPage />,
      },
      {
        path: 'roles',
        element: <AdminRolesPage />,
      },
      {
        path: 'topics',
        element: <AdminTopicsPage />,
      },
      {
        path: 'class-roles',
        element: <AdminClassRolesPage />,
      },

      {
        path: 'subscription-plans',
        element: <AdminSubscriptionPlansPage />,
      },
      {
        path: 'action-logs',
        element: <AdminActionLogsPage />,
      },
      {
        path: 'menu',
        element: <AdminMenuPage />,
      },
      {
        path: 'questions',
        element: <AdminQuestionsPage />,
      },
      {
        path: 'modules',
        element: <AdminModulesPage />,
      },
      {
        path: 'badges',
        element: <AdminBadgesPage />,
      },
      {
        path: 'classes',
        element: <AdminClassesPage />,
      },
      {
        path: 'payments',
        element: <AdminPaymentsPage />,
      },
      {
        path: 'profile',
        element: <ProfilePage />,
      },
      {
        path: 'reports',
        element: <AdminDashboard />,
      },
      {
        path: 'settings',
        element: <AdminSettingsPage />,
      },
    ],
  },

  // User Routes
  {
    path: '/user',
    loader: createProtectedLoader('user'),
    element: <UserLayout />,
    children: [
      {
        index: true,
        element: <Navigate to="/user/dashboard" replace />,
      },
      {
        path: 'dashboard',
        element: <UserDashboardPage />,
      },
      {
        path: 'my-courses',
        element: <UserMyCourses />,
      },
      {
        path: 'classes',
        element: <UserClassesPage />,
      },
      {
        path: 'classes/:classId',
        loader: classDetailLoader,
        element: <UserClassDetailPage />,
      },

      {
        path: 'classes/:classId/quiz/:quizId',
        element: <UserQuizEditorPage />,
      },
      {
        path: 'classes/:classId/assignments/new',
        element: <AssignmentBuilderPage />,
      },
      {
        path: 'classes/:classId/assignments/:assignmentId',
        element: <AssignmentBuilderPage />,
      },
      {
        path: 'classes/:classId/lessons/:lessonId',
        loader: meetingLessonLoader,
        element: <UserMeetingPage />,
      },
      {
        path: 'assignments',
        element: <UserAssignments />,
      },
      {
        path: 'grades',
        element: <UserGradesPage />,
      },
      {
        path: 'profile',
        element: <ProfilePage contanerProfile="bg-white p-6" />,
      },
      {
        path: 'quiz-host',
        element: <UserQuizHostPage />,
      },
      {
        path: 'questions',
        element: <UserQuestionsPage />,
      },
      {
        path: 'quiz-play/:sessionId',
        element: <UserQuizPlayerPage />,
      },
      {
        path: 'quiz-results/:sessionId',
        element: <UserQuizResultsPage />,
      },
      {
        path: 'meeting',
        element: <UserMeetingPage />,
      },
    ],
  },

  {
    path: '*',
    element: <NotFoundPage />,
  },
]);
