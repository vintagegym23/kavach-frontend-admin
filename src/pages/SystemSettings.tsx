import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getCheckposts } from '../../services/api';
import AdminLayout from '../components/AdminLayout';
import { formatIST } from '../utils/time';

const SystemSettings: React.FC = () => {
  const [checkposts, setCheckposts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCheckposts()
      .then(setCheckposts)
      .catch(err => console.error('Failed to load checkposts', err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <AdminLayout>
      <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-50 antialiased min-h-screen flex flex-col">
        <main className="flex-1 flex justify-center px-4 md:px-10 py-8">
          <div className="w-full max-w-[1000px] flex flex-col gap-8">

            {/* BREADCRUMB */}
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <Link to="/admin/dashboard" className="hover:text-primary">Home</Link>
              <span className="material-symbols-outlined text-[16px]">chevron_right</span>
              <span className="text-slate-900 dark:text-white font-medium">System Settings</span>
            </div>

            {/* TITLE */}
            <div className="flex flex-col gap-2 border-b border-slate-200 dark:border-slate-700 pb-6">
              <h1 className="text-3xl md:text-4xl font-black">System Settings</h1>
              <p className="text-slate-500">Live checkpost status and configuration (read-only)</p>
            </div>

            {/* CHECKPOSTS */}
            <section className="flex flex-col gap-4">
              <h2 className="text-xl font-bold">Checkpost Overview</h2>
              <div className="bg-white dark:bg-[#1a2430] border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
                <div className="w-full overflow-x-auto">
                <table className="w-full text-sm whitespace-nowrap min-w-[500px]">
                  <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 uppercase text-xs">
                    <tr>
                      <th className="px-6 py-4 text-left">Checkpost ID</th>
                      <th className="px-6 py-4 text-left">Location</th>
                      <th className="px-6 py-4 text-left">Status</th>
                      <th className="px-6 py-4 text-right">Latest Log</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                    {loading && (
                      <tr>
                        <td colSpan={4} className="px-6 py-6 text-center text-slate-400">Loading...</td>
                      </tr>
                    )}
                    {!loading && checkposts.length === 0 && (
                      <tr>
                        <td colSpan={4} className="px-6 py-6 text-center text-slate-400">No checkposts found</td>
                      </tr>
                    )}
                    {checkposts.map(cp => (
                      <tr key={cp.checkpost_id}>
                        <td className="px-6 py-4 font-mono font-medium">{cp.checkpost_id}</td>
                        <td className="px-6 py-4">{cp.location || '—'}</td>
                        <td className="px-6 py-4">
                          <span className={`font-bold ${cp.active ? 'text-emerald-500' : 'text-slate-400'}`}>
                            {cp.active ? 'Active' : 'Inactive'}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right text-xs text-slate-400">
                          {cp.latest_log_at ? formatIST(cp.latest_log_at) : 'No logs yet'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                </div>
              </div>
              <p className="text-xs text-slate-500">Active = log recorded in last 24 hours.</p>
            </section>

            {/* SECURITY */}
            <section className="flex flex-col gap-4">
              <h2 className="text-xl font-bold">Security Configuration</h2>
              <div className="bg-white dark:bg-[#1a2430] border border-slate-200 dark:border-slate-700 rounded-xl p-4 md:p-6 flex flex-col gap-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <span className="text-sm font-medium">JWT Session Expiry</span>
                  <span className="text-sm font-mono text-slate-500">Admin: 24h / Checkpost: 12h</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <span className="text-sm font-medium">Encryption</span>
                  <span className="text-sm font-mono text-slate-500">AES-256 (At Rest)</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <span className="text-sm font-medium">Role-Based Access</span>
                  <span className="text-sm font-mono text-slate-500">Enabled</span>
                </div>
              </div>
            </section>

            <div className="text-xs text-slate-500 text-center pt-6">
              Settings are locked in v1. Configuration APIs will be enabled in v2.
            </div>
          </div>
        </main>
      </div>
    </AdminLayout>
  );
};

export default SystemSettings;
