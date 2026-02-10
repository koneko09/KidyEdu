// Central list of API endpoints for the LMS English application
// Keep this file as the single source of truth for backend URIs.

export const ENDPOINTS = {
  AUTH: {
    LOGIN: "/auth/login",
    LOGOUT: "/auth/logout",
    PROFILE: "/auth/profile",
    REFRESH: "/auth/refresh",
  },

  USERS: {
    LIST: "/users",
    DETAIL: (id: string) => `/users/${id}`,
    CREATE: "/users",
    UPDATE: (id: string) => `/users/${id}`,
    DELETE: (id: string) => `/users/${id}`,
  },

  COURSES: {
    LIST: "/courses",
    DETAIL: (id: string) => `/courses/${id}`,
    CREATE: "/courses",
    UPDATE: (id: string) => `/courses/${id}`,
    DELETE: (id: string) => `/courses/${id}`,
  },

  STUDENTS: {
    LIST: "/students",
    DETAIL: (id: string) => `/students/${id}`,
  },

  TEACHERS: {
    LIST: "/teachers",
    DETAIL: (id: string) => `/teachers/${id}`,
  },

  ASSIGNMENTS: {
    LIST: "/assignments",
    DETAIL: (id: string) => `/assignments/${id}`,
    SUBMIT: (id: string) => `/assignments/${id}/submit`,
  },

  REPORTS: {
    SUMMARY: "/reports/summary",
    COURSE: (courseId: string) => `/reports/course/${courseId}`,
  },

  SETTINGS: {
    GET: "/settings",
    UPDATE: "/settings",
  },
} as const;

export type Endpoints = typeof ENDPOINTS;

export default ENDPOINTS;
