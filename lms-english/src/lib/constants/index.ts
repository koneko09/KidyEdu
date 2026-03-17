/**
 * Environment variables
 */

// API Configuration
export const API_BASE_URL = import.meta.env.VITE_API_URL;
export const APP_NAME = 'LMS English';
export const APP_VERSION = '1.0.0';

export const wso2Params = {
  wso2RedirectUri: import.meta.env.VITE_REDIRECT_URI_WSO2,
  wso2ClientId: import.meta.env.VITE_CLIENT_ID,
  wso2BaseUrl: import.meta.env.VITE_BASE_ADDRESS_WSO2,
  wso2LoginPath: import.meta.env.VITE_ADDRESS_LOGIN,
  wso2LogoutPath: import.meta.env.VITE_ADDRESS_LOGOUT,
} as const;

// Feature Flags
export const FEATURES = {
  ENABLE_2FA: false,
  ENABLE_NOTIFICATIONS: true,
  ENABLE_EMAIL_VERIFICATION: true,
};

// Select Options for forms
import {
  CommonStatus,
  CommonStatusLabels,
  UserStatus,
  UserStatusLabels,
  Gender,
  GenderLabels,
} from '../enums/status';

export const CommonStatusOptions = [
  { value: CommonStatus.INACTIVE, label: CommonStatusLabels[CommonStatus.INACTIVE] },
  { value: CommonStatus.ACTIVE, label: CommonStatusLabels[CommonStatus.ACTIVE] },
];

export const UserStatusOptions = [
  { value: UserStatus.LOCK, label: UserStatusLabels[UserStatus.LOCK] },
  { value: UserStatus.ACTIVE, label: UserStatusLabels[UserStatus.ACTIVE] },
];

export const GenderOptions = [
  { value: Gender.UNKNOWN, label: GenderLabels[Gender.UNKNOWN] },
  { value: Gender.MALE, label: GenderLabels[Gender.MALE] },
  { value: Gender.FEMALE, label: GenderLabels[Gender.FEMALE] },
  { value: Gender.OTHER, label: GenderLabels[Gender.OTHER] },
];

export const CLASS_COLOR_THEMES = [
  { headerBgClass: 'bg-indigo-700', avatarBgClass: '!bg-indigo-400' },
  { headerBgClass: 'bg-teal-700', avatarBgClass: '!bg-teal-400' },
  { headerBgClass: 'bg-rose-700', avatarBgClass: '!bg-rose-400' },
  { headerBgClass: 'bg-orange-800', avatarBgClass: '!bg-orange-400' },
  { headerBgClass: 'bg-blue-700', avatarBgClass: '!bg-blue-400' },
  { headerBgClass: 'bg-violet-700', avatarBgClass: '!bg-violet-400' },
  { headerBgClass: 'bg-emerald-700', avatarBgClass: '!bg-emerald-400' },
  { headerBgClass: 'bg-slate-700', avatarBgClass: '!bg-slate-400' },
  { headerBgClass: 'bg-cyan-700', avatarBgClass: '!bg-cyan-400' },
  { headerBgClass: 'bg-fuchsia-700', avatarBgClass: '!bg-fuchsia-400' },
  { headerBgClass: 'bg-amber-700', avatarBgClass: '!bg-amber-400' },
  { headerBgClass: 'bg-lime-700', avatarBgClass: '!bg-lime-400' },
  { headerBgClass: 'bg-red-700', avatarBgClass: '!bg-red-400' },
  { headerBgClass: 'bg-sky-700', avatarBgClass: '!bg-sky-400' },
  { headerBgClass: 'bg-pink-700', avatarBgClass: '!bg-pink-400' },
  { headerBgClass: 'bg-green-700', avatarBgClass: '!bg-green-400' },
];

export const URL_FIELD_KEYWORDS = ['url', 'link', 'image', 'avatar', 'photo', 'thumbnail'];
