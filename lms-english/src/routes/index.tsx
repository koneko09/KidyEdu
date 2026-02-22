import { createBrowserRouter, Navigate } from 'react-router-dom';
import { LandingPage } from '@/pages/guest/landing';
import { AboutPage } from '@/pages/guest/about';
import { GuestPricingPage } from '@/pages/guest/pricing';
import { ContactPage } from '@/pages/guest/contact';
import { LoginPage } from '@/pages/auth/login';
import LogoutPage from '@/pages/auth/logout';
import AdminLayout from '@/layouts/admin-layout';
import { UserLayout } from '@/layouts/user-layout';
import { AdminDashboard } from '@/pages/admin/dashboard';
import { AdminCoursesPage } from '@/pages/admin/courses';
import { AdminStudentsPage } from '@/pages/admin/students';
import { AdminSettingsPage } from '@/pages/admin/settings';
import { AdminTeachersPage } from '@/pages/admin/teachers';
import { AdminUsersPage } from '@/pages/admin/users';
import { AdminRolesPage } from '@/pages/admin/roles';
import { AdminClassRolesPage } from '@/pages/admin/class-roles';
import { AdminActionLogsPage } from '@/pages/admin/action-logs';
import { AdminSubscriptionPlansPage } from '@/pages/admin/subscription-plans';
import { AdminMenuPage } from '@/pages/admin/menu';
import { UserMyCourses } from '@/pages/user/my-courses';
import { UserAssignments } from '@/pages/user/assignments';
import { UserProfilePage } from '@/pages/user/profile';
import { UserGradesPage } from '@/pages/user/grades';
import { NotFoundPage, UnauthorizedPage } from '@/pages/error';
import { createProtectedLoader } from './loaders';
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
        path: 'class-roles',
        element: <AdminClassRolesPage />,
      },
      {
        path: 'courses',
        element: <AdminCoursesPage />,
      },
      {
        path: 'students',
        element: <AdminStudentsPage />,
      },
      {
        path: 'teachers',
        element: <AdminTeachersPage />,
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
        element: <Navigate to="/user/my-courses" replace />,
      },
      {
        path: 'my-courses',
        element: <UserMyCourses />,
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
        element: <UserProfilePage />,
      },
    ],
  },

  {
    path: '*',
    element: <NotFoundPage />,
  },
]);
