import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';

import Login from './components/login.tsx';
import Signup from './components/Signup';
import Dashboard from './pages/Dashboard.tsx';
import RoleManagement from './components/RoleManagement';
import PermissionManagement from './components/PermissionManagement';
import UserManagement from './components/UserManagemnet';
import ProtectedRoute from './components/protectedRoute.tsx';
import Layout from './components/Layout';
import ChatButton from './components/ChatButton';
import Homepage from './components/homePage/Homepage.tsx';

import './App.css';
import TenantDashboard from './pages/TenantDashboard.tsx';
import PushForm from './components/notifications/PushForm.tsx';

const AppRoutes: React.FC = () => {
  const { user } = useAuth();

  return (
    <>
      <Routes>
        {/* Public Routes */}
        <Route
          path="/login"
          element={!user ? <Login /> : <Navigate to="/dashboard" replace />}
        />
        <Route
          path="/signup"
          element={!user ? <Signup /> : <Navigate to="/dashboard" replace />}
        />

        {/* Homepage as separate protected route */}
        <Route
          path="/chatPage"
          element={
            <ProtectedRoute>
              <Homepage />
            </ProtectedRoute>
          }
        />

        {/* Other protected routes with Layout */}
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<Dashboard />} />
          <Route
            path="users"
            element={
              <ProtectedRoute requiredPermission="USER_READ">
                <UserManagement />
              </ProtectedRoute>
            }
          />
          <Route
            path="roles"
            element={
              <ProtectedRoute requiredPermission="ROLE_MANAGEMENT">
                <RoleManagement />
              </ProtectedRoute>
            }
          />
          <Route
            path="permissions"
            element={
              <ProtectedRoute requiredPermission="ROLE_MANAGEMENT">
                <PermissionManagement />
              </ProtectedRoute>
            }
          />
          <Route path="tend" element={<TenantDashboard />} />
          <Route path="push-message" element={<PushForm />} />
          
          {/* Default route for protected area */}
          <Route path="" element={<Navigate to="dashboard" replace />} />
        </Route>

        {/* Root redirect */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
      </Routes>

      {user && <ChatButton />}
    </>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </Router>
  );
};

export default App;