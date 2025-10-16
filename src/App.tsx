import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import ComplaintForm from './components/ComplaintForm';
import StatusTracker from './components/StatusTracker';
import AdminDashboard from './components/AdminDashboard';
import Analytics from './components/Analytics';
import Login from './pages/Login';
import { ComplaintProvider } from './context/ComplaintContext';
import { ProtectedRoute, PublicRoute } from './protect';

function App() {
  return (
    <Router>
      <ComplaintProvider>
        <Routes>
          {/* Public routes */}
          <Route
            path="/login"
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            }
          />
          <Route
            path="/"
            element={
              <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-blue-950 transition-colors">
                <Header />
                <main className="container mx-auto px-4 py-8">
                  <ComplaintForm />
                </main>
              </div>
            }
          />
          <Route
            path="/track"
            element={
              <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-blue-950 transition-colors">
                <Header />
                <main className="container mx-auto px-4 py-8">
                  <StatusTracker />
                </main>
              </div>
            }
          />

          {/* Protected routes */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-blue-950 transition-colors">
                  <Header />
                  <main className="container mx-auto px-4 py-8">
                    <AdminDashboard />
                  </main>
                </div>
              </ProtectedRoute>
            }
          />
          <Route
            path="/analytics"
            element={
              <ProtectedRoute>
                <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-blue-950 transition-colors">
                  <Header />
                  <main className="container mx-auto px-4 py-8">
                    <Analytics />
                  </main>
                </div>
              </ProtectedRoute>
            }
          />

          {/* Catch all route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </ComplaintProvider>
    </Router>
  );
}

export default App;