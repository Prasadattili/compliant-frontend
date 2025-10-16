import { Navigate, useLocation } from "react-router-dom";
import React from 'react';
import { isAuthenticated } from './utils/auth';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const isAdmin = localStorage.getItem('isAdmin') === 'true';
  const isAuth = isAuthenticated();
  const location = useLocation();

  if (!isAdmin || !isAuth) {
    // Redirect them to the login page, but save the current location they were trying to go to
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
}

export function PublicRoute({ children }: ProtectedRouteProps) {
  const isAdmin = localStorage.getItem('isAdmin') === 'true';
  const isAuth = isAuthenticated();
  const location = useLocation();

  if (isAdmin && isAuth) {
    // If they're already logged in, redirect to the page they came from or admin dashboard
    return <Navigate to={(location.state as any)?.from?.pathname || '/admin'} replace />;
  }

  return <>{children}</>;
}