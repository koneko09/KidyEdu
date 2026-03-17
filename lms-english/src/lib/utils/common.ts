import dayjs from 'dayjs';
import { URL_FIELD_KEYWORDS } from '../constants';
import { getMinioUrl } from './minio';

export function formatTime(seconds: number): string {
  if (!isFinite(seconds) || isNaN(seconds)) return '0:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

/**
 * Converts a plain object to FormData.
 * @param values - key/value object (e.g. from Ant Design form.getFieldsValue)
 * @param onEntry - optional callback per entry; return `true` to mark the entry as handled (skip default append)
 */
export const convertToFormData = (
  values: Record<string, any>,
  onEntry?: (key: string, value: any, formData: FormData) => boolean | void
): FormData => {
  const formData = new FormData();
  for (const [key, value] of Object.entries(values)) {
    if (value == null) continue;
    const handled = onEntry?.(key, value, formData);
    if (handled) continue;
    if (typeof value?.toISOString === 'function') {
      formData.append(key, value.toISOString());
    } else {
      formData.append(key, String(value));
    }
  }
  return formData;
};

export const convertDateFields = (obj: any) => {
  const newObj: any = {};

  Object.keys(obj).forEach((key) => {
    const value = obj[key];
    const isUrlField = URL_FIELD_KEYWORDS.some((keyword) => key.toLowerCase().includes(keyword));
    if (isUrlField) {
      newObj[key] = getMinioUrl(value);
      return;
    }
    // Detect ISO date string
    if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/.test(value)) {
      newObj[key] = dayjs(value);
    } else {
      newObj[key] = value;
    }
  });

  return newObj;
};
