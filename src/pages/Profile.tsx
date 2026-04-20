import React from 'react';
import AdminLayout from '../components/AdminLayout';
import { useAuth } from '../../context/AuthContext';

const Profile: React.FC = () => {
  const { user, logout } = useAuth();

  return (
    <AdminLayout>
      <div className="flex flex-col gap-6 md:gap-8">
        <div className="flex flex-wrap justify-between gap-3 items-start sm:items-end">
          <div className="flex flex-col gap-2">
            <h1 className="text-slate-900 dark:text-white text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em]">
              Profile & Settings
            </h1>
            <p className="text-slate-500 dark:text-[#92a4c9] text-sm md:text-base font-normal leading-normal">
              Manage your officer details, security preferences, and view audit logs.
            </p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-green-500/10 rounded-full border border-green-500/20 shrink-0">
            <span className="material-symbols-outlined text-green-500 text-sm">check_circle</span>
            <span className="text-green-600 dark:text-green-400 text-sm font-bold">Account Active</span>
          </div>
        </div>

        {/* Remaining profile content here */}
      </div>
    </AdminLayout>
  );
};

export default Profile;









