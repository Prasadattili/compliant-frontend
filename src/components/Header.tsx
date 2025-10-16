import React, { useState, useEffect } from 'react';
import { FileText, Search, Shield, BarChart3 } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const Header: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isAdmin = localStorage.getItem('isAdmin') === 'true';
  
  const navItems = [
    { id: '/', label: 'Submit Complaint', icon: FileText },
    { id: '/track', label: 'Track Status', icon: Search },
    ...(isAdmin ? [
      { id: '/admin', label: 'Admin Panel', icon: Shield },
      { id: '/analytics', label: 'Analytics', icon: BarChart3 },
    ] : []),
  ];

  // Dark mode state
  const [dark, setDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return false;
  });

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add('dark');
      document.body.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.body.classList.remove('dark');
    }
  }, [dark]);

  return (
    <header className="bg-white dark:bg-slate-900 shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <nav className="flex-1 flex items-center justify-center space-x-8">
            {navItems.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => navigate(id)}
                className={`flex items-center space-x-2 text-sm font-medium transition-colors
                  ${location.pathname === id
                    ? 'text-blue-600 dark:text-blue-400'
                    : 'text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400'
                  }`}
              >
                <Icon size={20} />
                <span>{label}</span>
              </button>
            ))}
          </nav>
          
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setDark(!dark)}
              className="p-2 text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
            >
              {dark ? '�' : '🌙'}
            </button>
            
            {isAdmin && (
              <button
                onClick={() => {
                  localStorage.removeItem('isAdmin');
                  localStorage.removeItem('token');
                  localStorage.removeItem('userEmail');
                  navigate('/login');
                }}
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Logout
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;