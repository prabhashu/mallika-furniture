import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
interface ProtectedRouteProps {
  children: React.ReactNode;
  requireAdmin?: boolean;
}
export function ProtectedRoute({
  children,
  requireAdmin = false
}: ProtectedRouteProps) {
  const { isAuthenticated, isAdmin } = useAuth();
  if (requireAdmin && !isAdmin) {
    return <Navigate to="/staff-login" replace />;
  }
  if (!isAuthenticated && requireAdmin) {
    return <Navigate to="/staff-login" replace />;
  }
  return <>{children}</>;
}