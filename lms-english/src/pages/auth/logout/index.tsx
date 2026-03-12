import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/lib/store/auth';
import { authService } from '@/api/service/auth';

export const LogoutPage: React.FC = () => {
  const calledRef = useRef(false);
  const navigate = useNavigate();
  const { accessToken, logout } = useAuthStore();

  useEffect(() => {
    if (calledRef.current) return;
    calledRef.current = true;

    const handleLogout = async () => {
      try {
        logout();

        await authService.logout({
          accessToken,
        });
        navigate('/login');
      } catch (err) {
        console.error('Logout API failed:', err);
      }
    };

    handleLogout();
  }, [logout, navigate, accessToken]);

  return <></>;
};

export default LogoutPage;
