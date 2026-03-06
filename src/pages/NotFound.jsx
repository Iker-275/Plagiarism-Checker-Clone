import React from 'react';

const NotFound= () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-slate-900">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-violet-600 mb-4">404</h1>
        <p className="text-slate-600 dark:text-slate-400">Page not found</p>
      </div>
    </div>
  );
};

export default NotFound;