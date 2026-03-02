import { createElement } from 'react';

import { LockOutlined, ReloadOutlined, UnlockOutlined } from '@ant-design/icons';

import { ClassStatus } from '@/lib/enums';
import { notificationService } from '@/api/service/notification';
import { classService } from '@/api/service';

export const useStreamTab = ({ classroom, onClassroomUpdate }: any) => {
  const handleRenewCode = async () => {
    try {
      const response = await classService.renewJoinCode(classroom?.id);
      if (response.data?.isSuccess) {
        notificationService.success('Đổi mã lớp thành công.');
        onClassroomUpdate?.();
      } else {
        notificationService.error(response.data?.message || 'Đổi mã lớp thất bại.');
      }
    } catch (error: any) {
      notificationService.error(error?.response?.data?.message || 'Đổi mã lớp thất bại.');
    }
  };

  const handleOpenClass = async () => {
    try {
      const response = await classService.open(classroom?.id);
      if (response.data?.isSuccess) {
        notificationService.success('Mở lớp học thành công.');
        onClassroomUpdate?.();
      } else {
        notificationService.error(response.data?.message || 'Mở lớp học thất bại.');
      }
    } catch (error: any) {
      notificationService.error(error?.response?.data?.message || 'Mở lớp học thất bại.');
    }
  };

  const handleCloseClass = async () => {
    try {
      const response = await classService.close(classroom?.id);
      if (response.data?.isSuccess) {
        notificationService.success('Đóng lớp học thành công.');
        onClassroomUpdate?.();
      } else {
        notificationService.error(response.data?.message || 'Đóng lớp học thất bại.');
      }
    } catch (error: any) {
      notificationService.error(error?.response?.data?.message || 'Đóng lớp học thất bại.');
    }
  };

  const menuItems = [
    {
      key: 'renewCode',
      label: 'Đổi mã lớp',
      icon: createElement(ReloadOutlined),
      onClick: handleRenewCode,
    },
    classroom?.status === ClassStatus.OPEN
      ? {
          key: 'closeClass',
          label: 'Đóng lớp học',
          icon: createElement(LockOutlined),
          onClick: handleCloseClass,
        }
      : {
          key: 'openClass',
          label: 'Mở lại lớp học',
          icon: createElement(UnlockOutlined),
          onClick: handleOpenClass,
        },
  ];

  return {
    menuItems,
  };
};
