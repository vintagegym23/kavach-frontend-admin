
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getLiveStats, getAdminLogs } from '../../services/api';
import AdminLayout from '../components/AdminLayout';
import { formatISTTime } from '../utils/time';

type LiveStat = {
  _id: string;
  total_vehicles: number;
  flagged: number;
  total_fines: number;
};

type LogRow = {
  _id: string;
  checkpost_id: string;
  vehicle_no: string;
  status: string;
  timestamp: string;
};

const LiveMonitor: React.FC = () => {
  const [liveStats, setLiveStats] = useState<LiveStat[]>([]);
  const [recentLogs, setRecentLogs] = useState<LogRow[]>([]);

  useEffect(() => {
    getLiveStats().then(setLiveStats);
    getAdminLogs({ page: 1, limit: 5 }).then(res => setRecentLogs(res.data));
  }, []);

  return (
    <AdminLayout>
    <div className="bg-background-light dark:bg-background-dark text-white flex flex-col">
      <main className="flex flex-col lg:flex-row lg:min-h-[calc(100vh-4rem)]">
        {/* MAIN */}
        <div className="flex-1 p-4 md:p-6">
          <div className="flex justify-between mb-4">
            <h2 className="text-xl font-bold">Checkpost Live Status</h2>
            <span className="text-emerald-400 text-sm font-bold">SYSTEM ONLINE</span>
          </div>

          <div className="bg-[#151c2b] rounded-xl border border-slate-800 overflow-x-auto mb-6">
            <table className="w-full text-sm whitespace-nowrap min-w-[400px]">
              <thead className="bg-slate-800 text-slate-400 uppercase text-xs">
                <tr>
                  <th className="px-6 py-3 text-left">Checkpost ID</th>
                  <th className="px-6 py-3 text-center">Vehicles</th>
                  <th className="px-6 py-3 text-center">Flagged</th>
                  <th className="px-6 py-3 text-right">Fines (₹)</th>
                </tr>
              </thead>
              <tbody>
                {liveStats.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-6 py-6 text-center text-slate-400">No checkpost activity today</td>
                  </tr>
                ) : (
                  liveStats.map((row: any) => (
                    <tr key={row.checkpost_id} className="border-t border-slate-700 hover:bg-slate-800/40">
                      <td className="px-6 py-3 font-mono">{row.checkpost_id}</td>
                      <td className="px-6 py-3 text-center">{Number(row.total_vehicles) || 0}</td>
                      <td className="px-6 py-3 text-center text-red-400">{Number(row.flagged) || 0}</td>
                      <td className="px-6 py-3 text-right font-mono">
                        ₹ {Number(row.total_fines || 0).toLocaleString()}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* RECENT LOGS */}
          <h3 className="text-lg font-bold mb-2">Recent ANPR Logs</h3>
          <div className="bg-[#151c2b] rounded-xl border border-slate-800 overflow-x-auto">
            <table className="w-full text-sm whitespace-nowrap min-w-[400px]">
              <thead className="bg-slate-800 text-slate-400 uppercase text-xs">
                <tr>
                  <th className="px-6 py-3">Time</th>
                  <th className="px-6 py-3">Checkpost</th>
                  <th className="px-6 py-3">Vehicle</th>
                  <th className="px-6 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentLogs.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-6 py-6 text-center text-slate-400">No recent logs</td>
                  </tr>
                ) : (
                  recentLogs.map((log: any) => (
                    <tr key={log.id} className="border-t border-slate-700 hover:bg-slate-800/40">
                      <td className="px-6 py-3 font-mono text-slate-400">
                        {formatISTTime(log.timestamp)}
                      </td>
                      <td className="px-6 py-3">{log.checkpost_id}</td>
                      <td className="px-6 py-3 font-bold">{log.vehicle_no}</td>
                      <td className={`px-6 py-3 font-bold ${
                        log.status === 'flagged' ? 'text-red-400' : 'text-green-400'
                      }`}>
                        {(log.status || '').toUpperCase()}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* SIDE PANEL (STATIC INCIDENT FEED – v2 real-time) */}
        <aside className="w-full lg:w-80 bg-[#151c2b] border-t lg:border-t-0 lg:border-l border-slate-800 p-4">
          <h3 className="font-bold text-lg mb-4 text-red-400">Incident Feed</h3>
          <div className="bg-red-900/20 border-l-4 border-red-500 p-4 rounded">
            <p className="font-bold text-sm">Flagged Vehicle</p>
            <p className="text-xs text-slate-300">Live alerts coming in V2</p>
          </div>
        </aside>
      </main>
    </div>
    </AdminLayout>
  );
};

export default LiveMonitor;
