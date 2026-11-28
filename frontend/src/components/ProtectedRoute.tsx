import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { authService } from '../services/auth';

export const ProtectedRoute: React.FC = () => {
  const user = authService.getCurrentUser();

  if (!user) {
    return <Navigate to="/signup" replace />;
  }

  return <Outlet />;
};
