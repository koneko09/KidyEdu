/**
 * API Endpoints
 *
 * Centralized definition of all API endpoints
 */

// Auth Endpoints
export const AUTH_ENDPOINTS = {
  LOGIN: `/Auth/login`,
  LOGOUT: `/Auth/logout`,
  REFRESH_TOKEN: `/Auth/refresh-token`,
  ME: `/Auth/me`,
} as const;

// Main API Endpoints
export const ENDPOINTS = {
  // User Management
  API_USER: `/User`,

  // System
  API_ACTION_LOG: `/ActionLog`,
  API_SUBSCRIPTION_PLAN: `/SubscriptionPlan`,
  API_ROLE: `/Role`,
  API_MENU: `/Menu`,
  API_PERMISSION: `/Permission`,
  API_MODULE: `/Module`,

  // Class Management
  API_CLASS: `/Class`,
  API_CLASS_MANAGEMENT: `/ClassManagement`,
  API_CLASS_ROLE: `/ClassRole`,
  API_ADMIN_CLASS_ROLE: `/admin/AdminClassRole`,

  // Learning
  API_LESSON: `/Lesson`,
  API_LESSON_ATTENDANCE: `/LessonAttendance`,
  API_ASSIGNMENT: `/Assignment`,
  API_ASSIGNMENT_SETTING: `/AssignmentSetting`,
  API_QUESTION: `/Question`,
  API_ADMIN_QUESTION: `/admin/AdminQuestion`,
  API_TOPIC: `/Topic`,
  API_ADMIN_TOPIC: `/admin/AdminTopic`,
  API_QUIZ_SESSION: `/QuizSession`,
  API_REALTIME_QUIZ: `/realtime-quiz`,

  // Class documents/materials
  API_CLASS_DOCUMENT: `/ClassDocument`,

  // Other
  API_BADGE: `/Badge`,
  API_PAYMENT: `/Payment`,
  API_ADMIN_CLASS: `/admin/AdminClass`,
  /** Thống kê dashboard quản trị — GET .../overview */
  API_ADMIN_DASHBOARD: `/admin/dashboard`,
  API_FILE_STORAGE: `/FileStorage`,
} as const;

// SignalR Hub Endpoints
export const HUB_ENDPOINTS = {
  QUIZ_SESSION: 'hubs/quiz-session',
} as const;
