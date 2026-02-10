import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/lib/store/auth-store";
import { authService } from "@/api/auth";
import { Spin } from "antd";

export const LogoutHandler: React.FC = () => {
  const calledRef = useRef(false);
  const navigate = useNavigate();
  const { getRefreshToken, logout } = useAuthStore();
  const [countdown, setCountdown] = useState(10);

  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown((prev) => (prev > 1 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (calledRef.current) return;
    calledRef.current = true;

    const handleLogout = async () => {
      try {
        logout();
        navigate("/login");

        if (getRefreshToken()) {
          await authService.logout({ refreshToken: getRefreshToken() });
        }
      } catch (err) {
        console.error("Logout API failed:", err);
      }
    };

    handleLogout();
  }, [getRefreshToken, logout, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="text-center">
        <Spin size="large" />
        <p className="mt-4 text-gray-600">Đang đăng xuất... ({countdown}s)</p>
      </div>
    </div>
  );
};

export default LogoutHandler;
