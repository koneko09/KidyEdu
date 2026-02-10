import { createBrowserRouter, Navigate } from "react-router-dom";
import { LandingPage } from "@/pages/guest/landing-page";
import { LoginPage } from "@/pages/auth/login-page";
import { LoginCallbackHandler } from "@/pages/auth/login-callback-handler";
import { LogoutHandler } from "@/pages/auth/logout-handler";
import { AdminLayout } from "@/layouts/admin-layout";
import { UserLayout } from "@/layouts/user-layout";
import { AdminDashboard } from "@/pages/admin/dashboard";
import { AdminCoursesPage } from "@/pages/admin/courses-page";
import { AdminStudentsPage } from "@/pages/admin/students-page";
import { AdminSettingsPage } from "@/pages/admin/settings-page";
import { AdminTeachersPage } from "@/pages/admin/teachers-page";
import { UserMyCourses } from "@/pages/user/my-courses";
import { UserAssignments } from "@/pages/user/assignments";
import { UserProfilePage } from "@/pages/user/Profile";
import { UserGradesPage } from "@/pages/user/Grades";
import { UnauthorizedPage } from "@/pages/error-pages";
// Note: old root-level pages were removed; admin-specific pages are imported above

export const router = createBrowserRouter([
  // Guest Routes
  {
    path: "/",
    element: <LandingPage />,
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/en/login",
    element: <LoginCallbackHandler />,
  },
  {
    path: "/en/logout",
    element: <LogoutHandler />,
  },

  // Error Routes
  {
    path: "/unauthorized",
    element: <UnauthorizedPage />,
  },

  // Admin Routes
  {
    path: "/admin",
    element: <AdminLayout />,
    children: [
      {
        index: true,
        element: <Navigate to="/admin/dashboard" replace />,
      },
      {
        path: "dashboard",
        element: <AdminDashboard />,
      },
      {
        path: "courses",
        element: <AdminCoursesPage />,
      },
      {
        path: "students",
        element: <AdminStudentsPage />,
      },
      {
        path: "teachers",
        element: <AdminTeachersPage />,
      },
      {
        path: "reports",
        element: <AdminDashboard />,
      },
      {
        path: "settings",
        element: <AdminSettingsPage />,
      },
    ],
  },

  // User Routes
  {
    path: "/user",
    element: <UserLayout />,
    children: [
      {
        index: true,
        element: <Navigate to="/user/my-courses" replace />,
      },
      {
        path: "my-courses",
        element: <UserMyCourses />,
      },
      {
        path: "assignments",
        element: <UserAssignments />,
      },
      {
        path: "grades",
        element: <UserGradesPage />,
      },
      {
        path: "profile",
        element: <UserProfilePage />,
      },
    ],
  },
]);
