import React from 'react';
import AdminLayout from '../components/AdminLayout';
import { Link } from 'react-router-dom';

const Analytics: React.FC = () => {
  return (
    <AdminLayout>
      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-2 mb-6 text-sm text-slate-500 dark:text-slate-400">
          <Link to="/admin/dashboard" className="hover:text-white transition-colors">Dashboard</Link>
          <span className="text-slate-600">/</span>
          <span className="text-primary font-medium">Analytics Overview</span>
        </div>
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-8">
          <div className="flex flex-col gap-2">
            <h1 className="text-3xl md:text-4xl font-black tracking-tight text-slate-900 dark:text-white">Analytics Overview</h1>
            <p className="text-slate-500 dark:text-slate-400 max-w-2xl">
              Detailed temporal trends and checkpost performance insights for strategic decision making.
            </p>
          </div>
          <button className="flex items-center gap-2 bg-primary hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg transition-colors shadow-lg shadow-primary/20 font-medium whitespace-nowrap self-start">
            <span className="material-symbols-outlined text-[20px]">download</span>
            <span>Export Report</span>
          </button>
        </div>
        {/* Remaining analytics content here */}
      </div>
    </AdminLayout>
  );
};

export default Analytics;
