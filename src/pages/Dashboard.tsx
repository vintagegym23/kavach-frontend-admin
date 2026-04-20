import React, { useEffect, useState } from 'react';
import AdminLayout from '../components/AdminLayout';
import {
  getTodayStats,
  getAdminLogs,
  getChallanTrend,
  getChallansByCheckpost
} from '../../services/api';
import { formatISTTime } from '../utils/time';

import {
  PieChart,
  Pie,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis
} from 'recharts';

/* Palette for up to 10 checkposts; cycles if more */
const CHECKPOST_COLORS = [
  '#3b82f6', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6',
  '#ec4899', '#14b8a6', '#f97316', '#6366f1', '#84cc16'
];

/* ========================= DASHBOARD ========================= */

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState({
    totalScanned: 0,
    flagged: 0,
    cleared: 0,
    fines: 0
  });
  const [latestLogs, setLatestLogs] = useState<any[]>([]);
  const [trend, setTrend] = useState<any[]>([]);
  const [dashLoading, setDashLoading] = useState(true);
  const [dashError, setDashError] = useState('');

  /* Yesterday's challans by checkpost */
  const [challanPie, setChallanPie] = useState<{ checkpost_id: string; name: string; challan_count: number }[]>([]);
  const [challanPieDate, setChallanPieDate] = useState('');
  const [challanPieLoading, setChallanPieLoading] = useState(true);
  const [challanPieError, setChallanPieError] = useState('');

  useEffect(() => {
    loadDashboard();
    loadChallanPie();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadDashboard = async () => {
    setDashLoading(true);
    setDashError('');

    // Run all three independently — one failure won't blank the others
    const [todayRes, logsRes, trendRes] = await Promise.allSettled([
      getTodayStats(),
      getAdminLogs({ today: 'true', page: 1 }),
      getChallanTrend(7)
    ]);

    if (todayRes.status === 'fulfilled') {
      const today = todayRes.value;
      setStats({
        totalScanned: Number(today?.total_vehicles) || 0,
        flagged:      Number(today?.flagged)         || 0,
        cleared:      Number(today?.cleared)         || 0,
        fines:        Number(today?.total_fines)     || 0
      });
    } else {
      console.error('Today stats failed:', todayRes.reason);
    }

    if (logsRes.status === 'fulfilled') {
      setLatestLogs(logsRes.value?.data || []);
    } else {
      console.error('Logs failed:', logsRes.reason);
    }

    if (trendRes.status === 'fulfilled') {
      setTrend(trendRes.value || []);
    } else {
      console.error('Trend failed:', trendRes.reason);
    }

    const anyFailed = [todayRes, logsRes, trendRes].some(r => r.status === 'rejected');
    if (anyFailed) {
      const firstErr = [todayRes, logsRes, trendRes]
        .filter((r): r is PromiseRejectedResult => r.status === 'rejected')
        .map(r => r.reason?.response?.data?.error || r.reason?.message)
        .find(Boolean);
      setDashError(firstErr || 'Some dashboard data failed to load');
    }

    setDashLoading(false);
  };

  const loadChallanPie = async () => {
      setChallanPieLoading(true);
      setChallanPieError('');
      try {
        const res = await getChallansByCheckpost();
        setChallanPie(
          (res.data || []).map((d, i) => ({
            ...d,
            fill: CHECKPOST_COLORS[i % CHECKPOST_COLORS.length]
          }))
        );
        setChallanPieDate(res.date || '');
      } catch {
        setChallanPieError('Failed to load challan data');
      } finally {
        setChallanPieLoading(false);
      }
    };

  return (
    <AdminLayout>
      <div className="flex flex-col gap-4 lg:gap-6">

        {/* ================= ERROR / LOADING BANNER ================= */}
        {dashError && (
          <div className="flex items-center justify-between rounded-xl border border-red-500/40 bg-red-500/10 px-4 sm:px-5 py-3 text-sm text-red-400 w-full overflow-hidden">
            <span className="truncate mr-2">{dashError}</span>
            <button
              onClick={loadDashboard}
              className="ml-auto rounded bg-red-500/20 px-3 py-1 text-xs font-bold hover:bg-red-500/40 shrink-0"
            >
              Retry
            </button>
          </div>
        )}

        {/* ================= STAT CARDS ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          <StatCard title="Today's Vehicles Scanned" value={stats.totalScanned} icon="directions_car" loading={dashLoading} />
          <StatCard title="Today's Flagged Vehicles" value={stats.flagged} icon="warning" danger loading={dashLoading} />
          <StatCard title="Today's Cleared Vehicles" value={stats.cleared} icon="check_circle" loading={dashLoading} />
          <StatCard title="Today's Fine Amount" value={`₹ ${stats.fines.toLocaleString()}`} icon="payments" loading={dashLoading} />
        </div>

        {/* ================= GRAPHS ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">

          {/* Today's Challans by Checkpost — Pie */}
          <div className="rounded-xl border p-4 lg:p-6 bg-white dark:bg-surface-dark hover:shadow-md transition-shadow w-full">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-bold text-base lg:text-lg truncate mr-2">Today's Challans by Checkpost</h3>
              {challanPieDate && (
                <span className="text-xs text-slate-400 shrink-0">{challanPieDate}</span>
              )}
            </div>

            {challanPieLoading ? (
              <div className="flex items-center justify-center h-[260px] text-slate-400 text-sm animate-pulse">
                Loading…
              </div>
            ) : challanPieError ? (
              <div className="flex flex-col items-center justify-center h-[260px] gap-3">
                <p className="text-red-400 text-sm text-center px-4">{challanPieError}</p>
                <button
                  onClick={loadChallanPie}
                  className="text-xs px-3 py-1 rounded bg-blue-600 text-white hover:bg-blue-700"
                >
                  Retry
                </button>
              </div>
            ) : challanPie.length === 0 ? (
              <div className="flex items-center justify-center h-[260px] text-slate-400 text-sm text-center px-4">
                No challans recorded today
              </div>
            ) : (
              <div className="w-full overflow-x-auto">
                <div className="min-w-[300px]">
                  <ResponsiveContainer width="100%" height={260}>
                    <PieChart>
                      <Pie
                        data={challanPie}
                        dataKey="challan_count"
                        nameKey="name"
                        innerRadius={55}
                        outerRadius={90}
                        paddingAngle={2}
                      />
                      <Tooltip
                        formatter={(value: number, name: string) => [`${value} challans`, name]}
                      />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}
          </div>

          {/* 7-Day Challan Collection — Bar */}
          <div className="rounded-xl border p-4 lg:p-6 bg-white dark:bg-surface-dark hover:shadow-md transition-shadow w-full">
            <h3 className="font-bold text-base lg:text-lg mb-4 truncate">Last 7 Days Challan Collection</h3>
            <div className="w-full overflow-x-auto">
              <div className="min-w-[400px]">
                <ResponsiveContainer width="100%" height={260}>
                  <BarChart data={trend}>
                    <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip formatter={(v: number) => [`₹ ${v.toLocaleString()}`, 'Amount']} />
                    <Bar dataKey="amount" fill="#3b82f6" radius={[3, 3, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

        </div>

        {/* ================= LATEST LOGS ================= */}
        <div className="rounded-xl border bg-white dark:bg-surface-dark hover:shadow-md transition-shadow w-full overflow-hidden">
          <div className="px-4 lg:px-6 py-4 font-bold border-b dark:border-slate-700 text-base lg:text-lg">
            Today's Latest Logs
          </div>
          <div className="w-full overflow-x-auto">
            <table className="w-full text-sm whitespace-nowrap min-w-[600px]">
              <thead className="bg-slate-50 dark:bg-slate-800/50">
                <tr>
                  <th className="px-4 lg:px-6 py-3 text-left">Vehicle</th>
                  <th className="px-4 lg:px-6 py-3 text-left">Checkpost</th>
                  <th className="px-4 lg:px-6 py-3 text-center">Status</th>
                  <th className="px-4 lg:px-6 py-3 text-right">Time (IST)</th>
                </tr>
              </thead>
              <tbody>
                {dashLoading ? (
                  <tr>
                    <td colSpan={4} className="px-4 lg:px-6 py-6 text-center text-slate-400 animate-pulse">
                      Loading…
                    </td>
                  </tr>
                ) : latestLogs.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-4 lg:px-6 py-6 text-center text-slate-400">
                      {dashError ? 'Failed to load logs' : 'No logs today'}
                    </td>
                  </tr>
                ) : (
                  latestLogs.map((log: any) => (
                    <tr key={log.id} className="border-t dark:border-slate-700">
                      <td className="px-4 lg:px-6 py-3 font-mono">{log.vehicle_no}</td>
                      <td className="px-4 lg:px-6 py-3 truncate max-w-[150px]">{log.checkpost_id}</td>
                      <td className="px-4 lg:px-6 py-3 text-center">
                        <span className={`px-2 py-1 rounded text-xs font-bold ${
                          log.status === 'flagged'
                            ? 'bg-red-500/10 text-red-400'
                            : log.status === 'pending'
                            ? 'bg-yellow-500/10 text-yellow-400'
                            : 'bg-green-500/10 text-green-400'
                        }`}>
                          {(log.status || '').toUpperCase()}
                        </span>
                      </td>
                      <td className="px-4 lg:px-6 py-3 text-right text-slate-500">
                        {formatISTTime(log.timestamp)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </AdminLayout>
  );
};

export default Dashboard;

/* ========================= STAT CARD ========================= */

const StatCard = ({
  title, value, icon, danger = false, loading = false
}: {
  title: string; value: any; icon: string; danger?: boolean; loading?: boolean;
}) => (
  <div className={`rounded-xl border p-4 lg:p-6 bg-white dark:bg-surface-dark hover:shadow-md transition-shadow w-full ${
    danger ? 'border-red-400' : 'border-slate-200 dark:border-slate-700'
  }`}>
    <p className="text-xs lg:text-sm text-slate-500 dark:text-slate-400">{title}</p>
    {loading ? (
      <div className="h-8 lg:h-9 w-24 mt-1 rounded bg-slate-200 dark:bg-slate-700 animate-pulse" />
    ) : (
      <h3 className={`text-2xl lg:text-3xl font-bold mt-1 truncate ${
        danger ? 'text-red-500' : 'text-slate-900 dark:text-white'
      }`}>
        {typeof value === 'number' ? value.toLocaleString() : value}
      </h3>
    )}
    <span className="material-symbols-outlined text-slate-400 mt-2">{icon}</span>
  </div>
);
