import React, { useEffect, useState } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { isAuthenticated, getAuthToken } from '../utils/auth';

interface PrivateRouteProps {
  allowedRoles?: string[];
}

const PrivateRoute: React.FC<PrivateRouteProps> = ({ allowedRoles }) => {
  const [isChecking, setIsChecking] = useState(true);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        // Check if user is authenticated
        const authenticated = isAuthenticated();
        const isAdmin = localStorage.getItem('isAdmin') === 'true';

        // If roles are specified, check if user has required role
        const hasRequiredRole = allowedRoles 
          ? isAdmin && allowedRoles.includes('admin')
          : true;

        setIsAuthorized(authenticated && hasRequiredRole);
      } catch (error) {
        console.error('Auth check failed:', error);
        setIsAuthorized(false);
      } finally {
        setIsChecking(false);
      }
    };

    checkAuth();
  }, [allowedRoles]);

  if (isChecking) {
    // You can replace this with a loading spinner
    return <div>Loading...</div>;
  }

  if (!isAuthorized) {
    // Redirect to login while saving the attempted location
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
};

export default PrivateRoute;
