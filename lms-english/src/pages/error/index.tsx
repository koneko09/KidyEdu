import { Result, Button } from 'antd';
import { useNavigate } from 'react-router-dom';
import { useEffect, type FC } from 'react';
import { useAuthStore } from '@/lib/store/auth';

export const UnauthorizedPage: FC = () => {
  const navigate = useNavigate();

  return (
    <Result
      status="403"
      title="Truy cập bị từ chối"
      subTitle="Bạn không có quyền truy cập trang này."
      extra={
        <Button type="primary" onClick={() => navigate('/')}>
          Quay lại trang chủ
        </Button>
      }
    />
  );
};

export const NotFoundPage: FC = () => {
  const navigate = useNavigate();
  const currentUser = useAuthStore((state) => state.currentUser);
  const getCurrentUser = useAuthStore((state) => state.getCurrentUser);
  const redirectPath = currentUser?.roleId == null ? '/' : '/admin/dashboard';

  useEffect(() => {
    void getCurrentUser();
  }, [getCurrentUser]);

  return (
    <Result
      status="404"
      title="Không tìm thấy"
      subTitle="Trang bạn tìm kiếm không tồn tại."
      extra={
        <Button type="primary" onClick={() => navigate(redirectPath)}>
          Quay lại trang chủ
        </Button>
      }
    />
  );
};
