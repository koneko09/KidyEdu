/**
 * API Response Type
 */
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

/**
 * User Type
 */
export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: "admin" | "teacher" | "student";
  avatar?: string;
  createdAt: string;
}

/**
 * Course Type
 */
export interface Course {
  id: string;
  name: string;
  code: string;
  description: string;
  level: "A1" | "A2" | "B1" | "B2" | "C1" | "C2";
  instructor: User;
  students: User[];
  status: "active" | "inactive" | "archived";
  startDate: string;
  endDate: string;
}

/**
 * Student Type
 */
export interface Student extends User {
  role: "student";
  courseSchedule?: Course[];
}

/**
 * Pagination Type
 */
export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
