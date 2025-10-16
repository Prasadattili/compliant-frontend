import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const RoleSelect: React.FC = () => {
  const navigate = useNavigate();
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
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-950 dark:to-blue-950">
      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -inset-[10px] bg-gradient-to-r from-blue-500/20 to-cyan-500/20 dark:from-blue-500/10 dark:to-cyan-500/10 blur-3xl opacity-50 animate-pulse"></div>
      </div>

      {/* Floating Dark Mode Toggle */}
      <button
        onClick={() => setDark((d) => !d)}
        className="fixed top-6 right-6 z-50 p-3 rounded-full bg-white/80 backdrop-blur dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 shadow-lg hover:bg-white dark:hover:bg-slate-800 transition-all duration-200"
        title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      >
        {dark ? '🌙' : '☀️'}
      </button>

      <div className="relative z-10 w-full max-w-4xl px-4">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-block mb-4 px-6 py-2 rounded-full bg-blue-500/10 dark:bg-blue-500/20 backdrop-blur">
            <span className="bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent font-medium">
              College complaint portal 
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-800 dark:text-white mb-6 tracking-tight">
            Complaint Desk 
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl mx-auto">
            Report and Track complaints easily and securely.
          </p>
        </div>

        {/* Role Selection Cards */}
        <div className="grid sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {/* Student Card */}
          <button
            onClick={() => navigate('/complaint')}
            className="group p-8 rounded-3xl bg-white dark:bg-slate-800 shadow-xl dark:shadow-2xl dark:shadow-blue-500/5 hover:shadow-2xl hover:shadow-blue-500/10 dark:hover:shadow-blue-500/10 transition-all duration-300 transform hover:scale-105"
          >
            <div className="bg-blue-500/10 dark:bg-blue-500/20 rounded-2xl p-4 mb-6 group-hover:scale-105 transition-transform">
              <span className="text-4xl">🎓</span>
            </div>
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">Student</h2>
            <p className="text-slate-600 dark:text-slate-300 mb-6">Submit your issue anonymously.</p>
            <span className="inline-flex items-center text-blue-600 dark:text-blue-400 font-semibold group-hover:gap-3 transition-all">
              Report <span className="ml-2">→</span>
            </span>
          </button>

          {/* Admin Card */}
          <button
            onClick={() => navigate('/login')}
            className="group p-8 rounded-3xl bg-white dark:bg-slate-800 shadow-xl dark:shadow-2xl dark:shadow-slate-500/5 hover:shadow-2xl hover:shadow-slate-500/10 dark:hover:shadow-slate-500/10 transition-all duration-300 transform hover:scale-105"
          >
            <div className="bg-slate-500/10 dark:bg-slate-500/20 rounded-2xl p-4 mb-6 group-hover:scale-105 transition-transform">
              <span className="text-4xl">🧑‍💼</span>
            </div>
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">Admin</h2>
            <p className="text-slate-600 dark:text-slate-300 mb-6">Access and handle complaints.</p>
            <span className="inline-flex items-center text-slate-600 dark:text-slate-400 font-semibold group-hover:gap-3 transition-all">
              Login <span className="ml-2">→</span>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default RoleSelect;
