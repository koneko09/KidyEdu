import type { NotificationInstance } from 'antd/es/notification/interface';

type NotificationType = 'success' | 'info' | 'warning' | 'error';

interface NotificationOptions {
  message: string;
  description?: string;
  duration?: number;
  placement?: 'top' | 'topLeft' | 'topRight' | 'bottom' | 'bottomLeft' | 'bottomRight';
  showProgress?: boolean;
  pauseOnHover?: boolean;
}

let notificationApi: NotificationInstance | null = null;

const setNotificationApi = (api: NotificationInstance) => {
  notificationApi = api;
};

const notify = (type: NotificationType, options: NotificationOptions) => {
  if (!notificationApi) {
    console.warn('Notification API not initialized');
    return;
  }

  notificationApi[type]({
    title: options.message,
    description: options.description,
    duration: options.duration ?? 4.5,
    placement: options.placement ?? 'topRight',
    showProgress: options.showProgress ?? true,
    pauseOnHover: options.pauseOnHover ?? true,
  });
};

const success = (
  message: string,
  description?: string,
  duration?: number,
  showProgress?: boolean
) => {
  notify('success', { message, description, duration, showProgress });
};

const error = (
  message: string,
  description?: string,
  duration?: number,
  showProgress?: boolean
) => {
  notify('error', { message, description, duration, showProgress });
};

const warning = (
  message: string,
  description?: string,
  duration?: number,
  showProgress?: boolean
) => {
  notify('warning', { message, description, duration, showProgress });
};

const info = (message: string, description?: string, duration?: number, showProgress?: boolean) => {
  notify('info', { message, description, duration, showProgress });
};

const open = (options: NotificationOptions & { type?: NotificationType }) => {
  const { type = 'info', ...rest } = options;
  notify(type, rest);
};

export const notificationService = {
  setNotificationApi,
  success,
  error,
  warning,
  info,
  open,
};

export default notificationService;
