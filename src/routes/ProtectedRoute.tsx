import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "../store/store";

export const ProtectedRoute: React.FC = () => {
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  const localToken =
    localStorage.getItem("admin_access_token") ||
    localStorage.getItem("accessToken") ||
    localStorage.getItem("adminToken") ||
    localStorage.getItem("token");

  if (!isAuthenticated && !localToken) {
    return <Navigate to="/adminlogin" replace />;
  }

  return <Outlet />;
};

export const PublicRoute: React.FC = () => {
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  const localToken =
    localStorage.getItem("admin_access_token") ||
    localStorage.getItem("accessToken") ||
    localStorage.getItem("adminToken") ||
    localStorage.getItem("token");

  if (isAuthenticated || localToken) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
};
