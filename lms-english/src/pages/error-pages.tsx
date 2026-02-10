import { Result, Button } from 'antd';
import { useNavigate } from 'react-router-dom';
import type { FC } from 'react';

export const UnauthorizedPage: FC = () => {
  const navigate = useNavigate();

  return (
    <Result
      status="403"
      title="Truy cập bị từ chối"
      subTitle="Bạn không có quyền truy cập trang này."
      extra={
        <Button type="primary" onClick={() => navigate(-1)}>
          Quay lại
        </Button>
      }
    />
  );
};

export const NotFoundPage: FC = () => {
  const navigate = useNavigate();

  return (
    <Result
      status="404"
      title="Không tìm thấy"
      subTitle="Trang bạn tìm kiếm không tồn tại."
      extra={
        <Button type="primary" onClick={() => navigate('/')}>
          Về trang chủ
        </Button>
      }
    />
  );
};
