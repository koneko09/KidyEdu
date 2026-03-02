import type { FC } from 'react';
import { Divider } from 'antd';

import { ConfirmModal } from '@/components';

import { RequestsList } from './components/requests-list';
import { useRequestsTab } from './hooks/use-requests-tab';

interface RequestsTabProps {
  classId?: string;
}

export const RequestsTab: FC<RequestsTabProps> = ({ classId }) => {
  const {
    requests,
    confirmRejectOpen,
    handleApprove,
    handleOpenRejectConfirm,
    handleCloseRejectConfirm,
    handleConfirmReject,
  } = useRequestsTab({ classId });

  return (
    <div className="pr-0 md:pr-6 pb-6 md:pb-0">
      <div className="mb-2">
        <h2 className="text-2xl font-semibold text-gray-800">Đơn yêu cầu</h2>
      </div>
      <Divider className="!my-0" />

      <div className="space-y-4">
        {!classId && <div className="text-gray-500 mt-4">Không tìm thấy lớp học</div>}
        {classId && requests.length === 0 && (
          <div className="text-gray-500">Chưa có đơn yêu cầu</div>
        )}

        <RequestsList
          requests={requests}
          onApprove={handleApprove}
          onReject={handleOpenRejectConfirm}
        />
      </div>

      <ConfirmModal
        open={confirmRejectOpen}
        onConfirm={handleConfirmReject}
        onCancel={handleCloseRejectConfirm}
        title="Từ chối đơn yêu cầu"
        content="Bạn có chắc muốn từ chối đơn yêu cầu này?"
        okText="Từ chối"
        cancelText="Hủy"
        okButtonProps={{ danger: true }}
        type="warning"
      />
    </div>
  );
};
