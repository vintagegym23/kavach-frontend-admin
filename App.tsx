import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

import Login from './src/pages/Login';
import Dashboard from './src/pages/Dashboard';
import Logs from './src/pages/Logs';
import Profile from './src/pages/Profile';
import Analytics from './src/pages/Analytics';
import Reports from './src/pages/Reports';
import LiveMonitor from './src/pages/LiveMonitor';
import SystemSettings from './src/pages/SystemSettings';
import Tickets from './src/pages/Tickets';
import HelpCenter from './src/pages/HelpCenter';

// 🔐 Hardened Protected Route
const ProtectedRoute = ({ children }: { children: React.ReactElement }) => {
  const { isAuthenticated, user } = useAuth();

  const allowedRoles = ['admin', 'sp', 'dsp', 'asp'];
  if (!isAuthenticated || !user || !allowedRoles.includes(user.role?.toLowerCase())) {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <HashRouter>
        <Routes>
          <Route path="/admin/login" element={<Login />} />

          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/logs"
            element={
              <ProtectedRoute>
                <Logs />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/analytics"
            element={
              <ProtectedRoute>
                <Analytics />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/reports"
            element={
              <ProtectedRoute>
                <Reports />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/monitor"
            element={
              <ProtectedRoute>
                <LiveMonitor />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/settings"
            element={
              <ProtectedRoute>
                <SystemSettings />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/tickets"
            element={
              <ProtectedRoute>
                <Tickets />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/help"
            element={
              <ProtectedRoute>
                <HelpCenter />
              </ProtectedRoute>
            }
          />

          <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
        </Routes>
      </HashRouter>
    </AuthProvider>
  );
};

export default App;
