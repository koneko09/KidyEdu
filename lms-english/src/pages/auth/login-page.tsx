import React from 'react';
import { Button, Card, Typography } from 'antd';
import { useNavigate } from 'react-router-dom';
import {
  buildLoginAddress,
  createLoginParams,
  generatePkcePair,
} from '@/lib/helpers/auth-helper';
import { PkceFlowKey } from '@/lib/enums/auth';
import { useAuthStore } from '@/lib/store/auth-store';

const { Title, Paragraph } = Typography;

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { getAccessToken } = useAuthStore();

  const handleWso2Login = async () => {
    if (getAccessToken()) {
      navigate('/admin/dashboard');
      return;
    }

    try {
      const { codeVerifier, codeChallenge, codeChallengeMethod } =
        await generatePkcePair();
      sessionStorage.setItem(PkceFlowKey.CodeVerifier, codeVerifier);

      const loginParams = createLoginParams('en', codeChallenge, codeChallengeMethod);
      const loginUrl = buildLoginAddress(loginParams);
      window.location.href = loginUrl;
    } catch (error) {
      console.error('Login error:', error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600">
      <Card className="w-full max-w-md shadow-2xl">
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">🎓</div>
          <Title level={2}>LMS English</Title>
          <Paragraph className="text-gray-600">
            Hệ thống quản lý lớp học trực tuyến
          </Paragraph>
        </div>

        <Button
          type="primary"
          size="large"
          block
          onClick={handleWso2Login}
          className="mb-4"
        >
          Đăng nhập với WSO2
        </Button>

        <div className="text-center text-gray-500 text-sm">
          <p>Sử dụng tài khoản WSO2 để đăng nhập</p>
        </div>
      </Card>
    </div>
  );
};

export default LoginPage;
