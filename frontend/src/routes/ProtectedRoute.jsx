import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  // Show a modern loading spinner/indicator during session restoration
  if (loading) {
    return (
      <div className="flex h-screen w-screen flex-col items-center justify-center bg-slate-950 text-white">
        <div className="h-16 w-16 animate-spin rounded-full border-t-4 border-indigo-500 border-opacity-70"></div>
        <p className="mt-4 font-medium text-slate-400">Restoring your session...</p>
      </div>
    );
  }

  // Not authenticated? Redirect to login page and store history location so we can redirect back later
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Role validation: check if the user role is authorized for this route
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-4 text-center">
        <div className="rounded-xl border border-red-950 bg-red-950/20 p-8 max-w-md shadow-2xl">
          <h2 className="text-2xl font-bold text-red-400 mb-2">Access Denied</h2>
          <p className="text-slate-400 mb-6">
            Your role as a <strong className="text-slate-300">{user.role}</strong> does not have permission to view this page.
          </p>
          <Navigate to="/" replace />
        </div>
      </div>
    );
  }

  return children;
};

export default ProtectedRoute;
