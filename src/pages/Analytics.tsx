import React from 'react';
import AdminLayout from '../components/AdminLayout';
import { Link } from 'react-router-dom';

const Analytics: React.FC = () => {
  return (
    <AdminLayout>
      <div className="flex flex-col gap-4 md:gap-6 p-4 md:p-6 lg:p-8">
        <div className="flex flex-wrap items-center gap-2 mb-4 md:mb-6 text-xs md:text-sm text-slate-500 dark:text-slate-400">
          <Link to="/admin/dashboard" className="hover:text-white transition-colors">Dashboard</Link>
          <span className="text-slate-600">/</span>
          <span className="text-primary font-medium">Analytics Overview</span>
        </div>
        
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 md:gap-6 mb-6 md:mb-8">
          <div className="flex flex-col gap-2">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-black tracking-tight text-slate-900 dark:text-white">Analytics Overview</h1>
            <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 max-w-2xl">
              Detailed temporal trends and checkpost performance insights for strategic decision making.
            </p>
          </div>
          <button className="flex items-center justify-center gap-2 bg-primary hover:bg-blue-700 text-white px-4 md:px-5 py-2 md:py-2.5 rounded-lg transition-colors shadow-sm hover:shadow-md font-medium whitespace-nowrap self-start w-full md:w-auto">
            <span className="material-symbols-outlined text-[18px] md:text-[20px]">download</span>
            <span>Export Report</span>
          </button>
        </div>

        {/* Analytics Charts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {/* Remaining analytics content here */}
        </div>
      </div>
    </AdminLayout>
  );
};

export default Analytics;
