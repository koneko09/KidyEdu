import { useCallback, useEffect, useState } from 'react';

import { classService, notificationService } from '@/api/service';

export const useRequestsTab = ({ classId }: any) => {
  const [requests, setRequests] = useState<any[]>([]);
  const [confirmRejectOpen, setConfirmRejectOpen] = useState(false);
  const [selectedRejectRequestId, setSelectedRejectRequestId] = useState<string | null>(null);

  const fetchPendingRequests = useCallback(async () => {
    if (!classId) {
      setRequests([]);
      return;
    }

    try {
      const response = await classService.getPendingRequests(classId);

      if (response.data?.isSuccess) {
        setRequests(response.data?.data || []);
        return;
      }
      notificationService.error(response.data?.message || 'Không tải được đơn yêu cầu.');
    } catch (error: any) {
      notificationService.error(error?.response?.data?.message || 'Không tải được đơn yêu cầu.');
      setRequests([]);
    }
  }, [classId]);

  useEffect(() => {
    (async () => {
      await fetchPendingRequests();
    })();
  }, [fetchPendingRequests]);

  const handleApprove = async (requestId: any) => {
    if (!requestId) {
      notificationService.error('Không tìm thấy đơn yêu cầu để phê duyệt.');
      return;
    }

    try {
      const response = await classService.approveJoinRequest(requestId);
      if (response.data?.isSuccess) {
        notificationService.success('Phê duyệt đơn yêu cầu thành công.');
        fetchPendingRequests();
      } else {
        notificationService.error(response.data?.message || 'Phê duyệt thất bại.');
      }
    } catch (error: any) {
      notificationService.error(error?.response?.data?.message || 'Phê duyệt thất bại.');
    }
  };

  const handleReject = async (requestId: any) => {
    if (!requestId) {
      notificationService.error('Không tìm thấy đơn yêu cầu để từ chối.');
      return;
    }

    try {
      const response = await classService.rejectJoinRequest(requestId);
      if (response.data?.isSuccess) {
        notificationService.success('Đã từ chối đơn yêu cầu.');
        fetchPendingRequests();
      } else {
        notificationService.error(response.data?.message || 'Từ chối thất bại.');
      }
    } catch (error: any) {
      notificationService.error(error?.response?.data?.message || 'Từ chối thất bại.');
    }
  };

  const handleOpenRejectConfirm = (requestId: string) => {
    setSelectedRejectRequestId(requestId);
    setConfirmRejectOpen(true);
  };

  const handleCloseRejectConfirm = () => {
    setConfirmRejectOpen(false);
    setSelectedRejectRequestId(null);
  };

  const handleConfirmReject = async () => {
    if (!selectedRejectRequestId) {
      notificationService.error('Không tìm thấy đơn yêu cầu để từ chối.');
      return;
    }

    await handleReject(selectedRejectRequestId);
    handleCloseRejectConfirm();
  };

  return {
    requests,
    confirmRejectOpen,
    handleApprove,
    handleOpenRejectConfirm,
    handleCloseRejectConfirm,
    handleConfirmReject,
  };
};
