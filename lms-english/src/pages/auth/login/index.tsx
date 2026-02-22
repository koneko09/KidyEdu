import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Button, Result } from 'antd';
import { useNavigate } from 'react-router-dom';
import { buildLoginAddress, createLoginParams, generatePkcePair } from '@/lib/utils/auth';
import { PkceFlowKey } from '@/lib/enums/auth';
import { useAuthStore } from '@/lib/store/auth';
import { authService } from '@/api/service/auth';

export const LoginPage: React.FC = () => {
  const calledRef = useRef(false);
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();
  const {
    getAccessToken,
    getCurrentUser,
    refreshCurrentUser,
    setAccessToken,
    setRefreshToken,
    logout,
  } = useAuthStore();

  const getDashboardPath = useCallback((user: any) => {
    return user?.roleId == null ? '/user/dashboard' : '/admin/dashboard';
  }, []);

  const redirectByCurrentUser = useCallback(async (): Promise<boolean> => {
    if (!getAccessToken()) {
      return false;
    }

    let currentUser = getCurrentUser();
    if (!currentUser) {
      await refreshCurrentUser();
      currentUser = getCurrentUser();
    }

    if (currentUser) {
      navigate(getDashboardPath(currentUser), { replace: true });
      return true;
    }

    return false;
  }, [getAccessToken, getCurrentUser, refreshCurrentUser, navigate, getDashboardPath]);

  const handleWso2Login = useCallback(async () => {
    try {
      const { codeVerifier, codeChallenge, codeChallengeMethod } = await generatePkcePair();
      sessionStorage.setItem(PkceFlowKey.CodeVerifier, codeVerifier);

      const loginParams = createLoginParams(codeChallenge, codeChallengeMethod);
      const loginUrl = buildLoginAddress(loginParams);
      window.location.href = loginUrl;
    } catch (error) {
      console.error('Login error:', error);
      setError('Không thể chuyển hướng sang màn hình đăng nhập WSO2');
    }
  }, []);

  const handleLoginCallback = useCallback(
    async (code: string) => {
      const codeVerifier = sessionStorage.getItem(PkceFlowKey.CodeVerifier);
      if (!codeVerifier) {
        setError('Code verifier không tồn tại, vui lòng đăng nhập lại');
        return;
      }

      try {
        sessionStorage.removeItem(PkceFlowKey.CodeVerifier);

        const result = await authService.login({
          authorizationCode: code,
          codeVerifier,
        });

        if (!result.data.isSuccess) {
          setError('Đăng nhập không thành công');
          return;
        }

        setAccessToken(result.data.data.accessToken);
        setRefreshToken(result.data.data.refreshToken);

        await refreshCurrentUser();
        const currentUser = getCurrentUser();

        if (!currentUser) {
          setError('Không lấy được thông tin người dùng hiện tại');
          return;
        }

        navigate(getDashboardPath(currentUser), { replace: true });
      } catch (err: any) {
        console.error('Login callback failed:', err);
        setError(err?.message || 'Lỗi đăng nhập');
      }
    },
    [
      setAccessToken,
      setRefreshToken,
      refreshCurrentUser,
      getCurrentUser,
      navigate,
      getDashboardPath,
    ]
  );

  useEffect(() => {
    if (calledRef.current) return;
    calledRef.current = true;

    const executeAuthFlow = async () => {
      const searchParams = new URLSearchParams(window.location.search);
      const code = searchParams.get('code');

      if (code) {
        await handleLoginCallback(code);
        return;
      }

      const redirected = await redirectByCurrentUser();
      if (redirected) {
        return;
      }

      logout();
      await handleWso2Login();
    };

    executeAuthFlow();
  }, [handleLoginCallback, redirectByCurrentUser, logout, handleWso2Login]);

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <Result
          status="error"
          title="Đăng nhập thất bại"
          subTitle={error}
          extra={
            <Button type="primary" onClick={handleWso2Login}>
              Thử đăng nhập lại
            </Button>
          }
        />
      </div>
    );
  }

  return <></>;
};

export default LoginPage;
