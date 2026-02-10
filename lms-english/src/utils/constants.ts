/**
 * Environment variables
 */

// API Configuration
export const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3000/api";
export const APP_NAME = "LMS English";
export const APP_VERSION = "1.0.0";

// Feature Flags
export const FEATURES = {
  ENABLE_2FA: false,
  ENABLE_NOTIFICATIONS: true,
  ENABLE_EMAIL_VERIFICATION: true,
};
