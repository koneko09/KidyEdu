import { Navigate } from "react-router-dom";
import { useAuth } from "@/hooks/use-auth";
import type { ReactNode, FC } from "react";

interface ProtectedRouteProps {
  children: ReactNode;
  requiredRole?: "admin" | "user" | "teacher";
}

export const ProtectedRoute: FC<ProtectedRouteProps> = ({
  children,
  requiredRole,
}) => {
  // const { isAuthenticated, user } = useAuth();

  // if (!isAuthenticated) {
  //   return <Navigate to="/login" replace />;
  // }

  // if (requiredRole && user?.role !== requiredRole) {
  //   return <Navigate to="/unauthorized" replace />;
  // }

  return <>{children}</>;
};

export const GuestRoute: FC<{ children: ReactNode }> = ({ children }) => {
  // const { isAuthenticated } = useAuth();

  // if (isAuthenticated) {
  //   return <Navigate to="/dashboard" replace />;
  // }

  return <>{children}</>;
};

export const AdminRoute: FC<{ children: ReactNode }> = ({ children }) => {
  // const { isAuthenticated, user } = useAuth();

  // if (!isAuthenticated) {
  //   return <Navigate to="/login" replace />;
  // }

  // if (user?.role !== "admin") {
  //   return <Navigate to="/unauthorized" replace />;
  // }

  return <>{children}</>;
};
