import { Avatar, Button } from 'antd';
import { UserOutlined } from '@ant-design/icons';

import { CLASS_COLOR_THEMES } from '@/lib/constants';

export const RequestsList = ({ requests, onApprove, onReject }: any) => {
  return (
    <>
      {requests.map((request: any, index: number) => (
        <div
          key={request?.id}
          className="flex items-center cursor-pointer justify-between border-b border-gray-100 py-3 "
        >
          <div className="flex items-center gap-3">
            <Avatar
              src={request?.requesterAvatar || undefined}
              icon={!request?.requesterAvatar && <UserOutlined />}
              className={CLASS_COLOR_THEMES[index % CLASS_COLOR_THEMES.length].avatarBgClass}
            />
            <div>
              <span className="text-base text-gray-800">
                {request?.requesterName} - {request?.requesterEmail}
              </span>
              <span className="text-sm text-gray-500 block">
                Yêu cầu tham gia vào {new Date(request?.requestedAt).toLocaleString('vi-VN')}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button type="primary" onClick={() => onApprove(request?.id)}>
              Phê duyệt
            </Button>

            <Button danger className="hover:bg-red-500" onClick={() => onReject(request?.id)}>
              Từ chối
            </Button>
          </div>
        </div>
      ))}
    </>
  );
};
