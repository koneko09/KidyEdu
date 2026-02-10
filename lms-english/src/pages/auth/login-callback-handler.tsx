import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { PkceFlowKey } from "@/lib/enums/auth";
import { useAuthStore } from "@/lib/store/auth-store";
import { authService } from "@/api/auth";
import { Spin, Result } from "antd";

export const LoginCallbackHandler: React.FC = () => {
  const calledRef = useRef(false);
  const [countdown, setCountdown] = useState(15);
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();
  const { setAccessToken, setRefreshToken } = useAuthStore();

  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown((prev) => (prev > 1 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (calledRef.current) return;
    calledRef.current = true;

    const handleLoginCallback = async () => {
      try {
        const searchParams = new URLSearchParams(window.location.search);
        const code = searchParams.get("code");

        if (!code) {
          setError("Không tìm thấy authorization code");
          setTimeout(() => navigate("/login"), 2000);
          return;
        }

        const codeVerifier = sessionStorage.getItem(PkceFlowKey.CodeVerifier);
        if (!codeVerifier) {
          setError("Code verifier not found");
          setTimeout(() => navigate("/login"), 2000);
          return;
        }

        sessionStorage.removeItem(PkceFlowKey.CodeVerifier);

        const result = await authService.login({
          authorizationCode: code,
          codeVerifier,
          language: "en",
        });

        if (result.data.isSuccess) {
          console.log("Login successful:", result.data);
          setAccessToken(result.data.data.accessToken);
          setRefreshToken(result.data.data.refreshToken);
          setTimeout(() => navigate("/admin/dashboard"), 1000);
        } else {
          setError("Đăng nhập không thành công");
          setTimeout(() => navigate("/login"), 2000);
        }
      } catch (err: any) {
        console.error("Login callback failed:", err);
        setError(err.message || "Lỗi đăng nhập");
        setTimeout(() => navigate("/login"), 2000);
      }
    };

    handleLoginCallback();
  }, []);

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <Result
          status="error"
          title="Đăng nhập thất bại"
          subTitle={error}
          extra={
            <a href="/login" className="text-blue-600">
              Quay lại trang đăng nhập
            </a>
          }
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="text-center">
        <Spin size="large" />
        <p className="mt-4 text-gray-600">
          Đang xử lý đăng nhập... ({countdown}s)
        </p>
      </div>
    </div>
  );
};

export default LoginCallbackHandler;
