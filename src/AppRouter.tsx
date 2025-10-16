import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import RoleSelect from './pages/RoleSelect';
import ComplaintForm from './components/ComplaintForm';
import AdminDashboard from './components/AdminDashboard';
import StatusTracker from './components/StatusTracker';
import Analytics from './components/Analytics';
import Login from './pages/Login';
import PrivateRoute from './components/PrivateRoute';
import NotAuthorized from './pages/NotAuthorized';
import { ComplaintProvider } from './context/ComplaintContext';

const AppRouter: React.FC = () => (
  <ComplaintProvider>
    <Router>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<RoleSelect />} />
        <Route path="/complaint" element={<ComplaintForm />} />
        <Route path="/track" element={<StatusTracker />} />
        <Route path="/login" element={<Login />} />
        <Route path="/not-authorized" element={<NotAuthorized />} />

        {/* Protected routes */}
        <Route element={<PrivateRoute allowedRoles={['admin']} />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/analytics" element={<Analytics />} />
        </Route>

        {/* Catch all route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  </ComplaintProvider>
);

export default AppRouter;
