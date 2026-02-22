/**
 * API Response Type
 */

/**
 * User Type
 */
export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'admin' | 'teacher' | 'student';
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
  level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  instructor: User;
  students: User[];
  status: 'active' | 'inactive' | 'archived';
  startDate: string;
  endDate: string;
}

/**
 * Student Type
 */
export interface Student extends User {
  role: 'student';
  courseSchedule?: Course[];
}

/**
 * Pagination Type
 */
export interface PaginatedResponse {
  items: any;
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

/**
 * Pagination Model from Backend
 */
export interface PaginationModel {
  totalRow: number;
  list: any;
}

/**
 * Select Option Type for Filter Select
 */
export interface SelectOption {
  label: any;
  value: string | number;
}

export type MenuNode = {
  id: string;
  name: string;
  icon?: string | null;
  url?: string | null;
  target?: string | null;
  parentId?: string | null;
  priority?: number | null;
  status: number;
  moduleId?: string | null;
  children: MenuNode[];
};

export type MenuTreeWithContext = {
  context: number;
  menus: MenuNode[];
};

/**
 * Pagination Filter Model
 * Represents a single filter configuration
 *
 * Backend Logic:
 * - filterFields: Array of fields to search (combined with OR)
 * - Different filters: Combined with AND
 * - condition: Comparison operator (==, !=, >, <, >=, <=)
 * - For strings: Backend auto uses Contains + ToLower
 * - For dates: Compares by Date.Date
 * - For date ranges: Use object {from: 'date', to: 'date'}
 */
export interface PaginationFilter {
  filterFields: string[]; // Fields to search (OR condition between fields)
  value?: any; // Filter value
  condition: string; // Comparison operator: '==', '!=', '>', '<', '>=', '<='
  filterType: number; // FilterType enum (0=INPUT, 1=SELECT, 2=DATE_PICKER, etc.)
  title?: string; // Display label
  options?: SelectOption[]; // Options for SELECT type
  placeholder?: string; // Placeholder text
  visible?: boolean; // Default: true (show), set false to hide
  disabled?: boolean; // Disable input
  className?: string; // Custom Tailwind/CSS classes for the filter item
  allowClear?: boolean; // Allow clear value
  format?: string; // Date format (e.g., 'DD/MM/YYYY')
  showTime?: boolean; // Show time in date picker
  multiple?: boolean; // Multiple selection for SELECT
}

/**
 * Pagination Request Model
 * Used to request paginated and filtered data from backend
 */
export interface PaginationRequest {
  orderByColumn?: string;
  orderByType?: string;
  filters?: PaginationFilter[];
  pageIndex?: number;
  pageSize?: number;
}

/**
 * Filter Request Model (Legacy)
 * Used for string-based filter requests
 */
