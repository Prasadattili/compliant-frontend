import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { isAuthenticated, api } from '../utils/auth';

type LoginResponse = {
  success: boolean;
  token: string;
  email: string;
  message?: string;
}

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated()) {
      navigate('/admin');
    }
  }, [navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    try {
      setError(''); // Clear any previous errors
      
      const response = await api.post<LoginResponse>('/api/admin/login', {
        email,
        password,
      });

      const data = response.data;
      
      if (data.success && data.token) {
        try {
          // Store the authentication data securely
          localStorage.setItem('token', data.token);
          localStorage.setItem('isAdmin', 'true');
          localStorage.setItem('userEmail', data.email);
          
          // Also store in sessionStorage for session persistence
          sessionStorage.setItem('token', `Bearer ${data.token}`);
          
          console.log('Login successful, token stored');
          
          // Redirect to the previous attempted location or admin dashboard
          const from = (location.state as any)?.from?.pathname || '/admin';
          navigate(from, { replace: true });
        } catch (storageError) {
          console.error('Error storing authentication data:', storageError);
          setError('Error storing authentication data. Please try again.');
        }
      } else {
        console.error('Login failed:', data.message);
        setError(data.message || 'Invalid credentials');
        // Clear any existing tokens on failed login
        localStorage.removeItem('token');
        localStorage.removeItem('isAdmin');
        localStorage.removeItem('userEmail');
        sessionStorage.removeItem('token');
      }
    } catch (err) {
      console.error('Login error:', err);
      setError('Server error. Please try again later.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-slate-100 dark:from-slate-900 dark:to-blue-950">
      <div className="w-full max-w-sm">
        <button
          onClick={() => navigate(-1)}
          className="mb-4 px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors w-full"
        >
          ← Back
        </button>
        <form onSubmit={handleLogin} className="bg-white dark:bg-slate-900 p-8 rounded-xl shadow-lg w-full">
          <h2 className="text-2xl font-bold mb-6 text-blue-700 dark:text-blue-200 text-center">Admin Login</h2>
          <input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="w-full px-4 py-3 mb-4 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-800"
          />
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            className="w-full px-4 py-3 mb-4 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-800"
          />
          {error && <div className="text-red-600 text-sm mb-4">{error}</div>}
          <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">Login</button>
        </form>
      </div>
    </div>
  );
};

export default Login;
