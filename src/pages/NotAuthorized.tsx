import React from 'react';

const NotAuthorized: React.FC = () => (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-slate-100 dark:from-slate-900 dark:to-blue-950">
    <div className="bg-white dark:bg-slate-900 p-8 rounded-xl shadow-lg w-full max-w-md text-center">
      <h2 className="text-2xl font-bold text-red-600 mb-4">Not Authorized</h2>
      <p className="text-slate-700 dark:text-slate-200 mb-6">You do not have access to this page.</p>
      <a href="/" className="text-blue-600 hover:underline">Go to Home</a>
    </div>
  </div>
);

export default NotAuthorized;
