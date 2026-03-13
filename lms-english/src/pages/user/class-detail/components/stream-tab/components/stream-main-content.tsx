import { Avatar, Button, Divider } from 'antd';
import { EllipsisOutlined, PlusOutlined, ReloadOutlined, UserOutlined } from '@ant-design/icons';

export const StreamMainContent = ({ classroom, user }: any) => {
  return (
    <div className="lg:col-span-4 space-y-4">
      <div className="flex items-center gap-2">
        <Button type="primary" className="!rounded-full" icon={<PlusOutlined />}>
          Thông báo mới
        </Button>
        <Button type="text" icon={<ReloadOutlined />}>
          Đăng lại
        </Button>
      </div>

      <div className="rounded-3xl bg-blue-100 p-5">
        <h3 className="text-4xl font-semibold text-gray-800 mb-2">
          Bạn có thể tuỳ chỉnh cách bài tập trên lớp xuất hiện trên bảng tin
        </h3>
        <p className="text-gray-600 mb-3">
          Bạn có thể ẩn hoặc mở rộng bài tập trên lớp để xem thêm thông tin chi tiết.
        </p>
        <div className="flex items-center justify-end gap-3">
          <Button type="link">Tìm hiểu thêm</Button>
          <Button type="link">Xem chế độ cài đặt</Button>
        </div>
      </div>

      <div className="rounded-xl border border-gray-200 overflow-hidden">
        <div className="p-4 flex items-start justify-between">
          <div className="flex items-start gap-3">
            <Avatar icon={<UserOutlined />} />
            <div>
              <div className="text-base font-semibold text-gray-800">{classroom?.ownerName}</div>
              <div className="text-sm text-gray-500">Hôm nay</div>
              <div className="mt-3 text-gray-800 uppercase">
                Xin chào{' '}
                {[user?.firstName, user?.lastName].filter(Boolean).join(' ') || user?.userName}
              </div>
            </div>
          </div>
          <Button type="text" icon={<EllipsisOutlined />} />
        </div>
        <Divider className="!my-0" />
        <div className="px-4 py-3">
          <Button type="link">Thêm nhận xét</Button>
        </div>
      </div>
    </div>
  );
};
