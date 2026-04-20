import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getAdminLogs } from '../../services/api';
import AdminLayout from '../components/AdminLayout';
import { formatIST, formatAudit } from '../utils/time';


const Logs: React.FC = () => {
  const { user } = useAuth();

  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [filters, setFilters] = useState({
    search: '',
    startDate: '',
    endDate: '',
    checkpost: '',
    vehicleNo: ''
  });

  // 🔄 Fetch logs
  const fetchLogs = async (exportCSV = false) => {
    setLoading(true);
    setError('');
    try {
      const res = await getAdminLogs({
        page,
        export: exportCSV,
        vehicleNo: filters.vehicleNo || filters.search,
        checkpost: filters.checkpost || undefined,
        startDate: filters.startDate || undefined,
        endDate: filters.endDate || undefined
      });

      setLogs(res.data || []);
      setTotalPages(res.totalPages || 1);
    } catch (err: any) {
      console.error('Failed to fetch logs', err);
      setError(err?.response?.data?.error || err?.message || 'Failed to load logs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, [page]);

  const handleApplyFilters = () => {
    setPage(1);
    fetchLogs();
  };

  const handleExport = async () => {
    const res = await getAdminLogs({
      export: true,
      vehicleNo: filters.vehicleNo,
      checkpost: filters.checkpost,
      startDate: filters.startDate,
      endDate: filters.endDate
    });

    const csvRows = [
      ['Vehicle No', 'Checkpost', 'Driver', 'Phone', 'Status', 'Challans', 'Pending', 'Timestamp'],
      ...res.data.map((l: any) => [
        l.vehicle_no,
        l.checkpost_id || '',
        l.driver_name || '',
        l.driver_phone || '',
        l.status,
        l.echallan_summary?.challan_count || 0,
        l.echallan_summary?.total_pending_amount || 0,
        formatIST(l.timestamp)
      ])
    ];

    const csv = csvRows.map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = 'kavach_logs.csv';
    a.click();
  };

  return (
    <AdminLayout>
    
    <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col font-display text-white">
      

      <main className="flex-1 px-6 py-6 md:px-10 lg:px-20 max-w-[1600px] mx-auto w-full">

        {/* FILTERS */}
        <div className="bg-[#192233] rounded-xl border border-[#232f48] p-5 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <input
              className="bg-[#111722] border border-[#324467] text-white rounded-lg p-2.5"
              placeholder="Search / Vehicle No"
              value={filters.search}
              onChange={e => setFilters({ ...filters, search: e.target.value })}
            />

            <input
              type="date"
              className="bg-[#111722] border border-[#324467] text-white rounded-lg p-2.5"
              value={filters.startDate}
              onChange={e => setFilters({ ...filters, startDate: e.target.value })}
            />

            <input
              type="date"
              className="bg-[#111722] border border-[#324467] text-white rounded-lg p-2.5"
              value={filters.endDate}
              onChange={e => setFilters({ ...filters, endDate: e.target.value })}
            />

            <input
              className="bg-[#111722] border border-[#324467] text-white rounded-lg p-2.5"
              placeholder="Checkpost ID"
              value={filters.checkpost}
              onChange={e => setFilters({ ...filters, checkpost: e.target.value })}
            />

            <button
              onClick={handleApplyFilters}
              className="bg-primary hover:bg-blue-600 rounded-lg font-bold"
            >
              Apply
            </button>
          </div>
        </div>

        {/* TABLE */}
        <div className="bg-[#192233] rounded-xl border border-[#232f48] overflow-hidden w-full">
          {error && (
            <div className="px-6 py-4 text-sm text-red-400 bg-red-500/10 border-b border-[#232f48]">
              {error} — <button onClick={() => fetchLogs()} className="underline hover:text-red-300">Retry</button>
            </div>
          )}

          <div className="w-full overflow-x-auto">
            <table className="w-full text-xs lg:text-sm whitespace-nowrap min-w-[800px]">
              <thead className="bg-[#111722] text-[#92a4c9] uppercase sticky top-0 z-10">
                <tr>
                  <th className="px-3 py-2 lg:px-6 lg:py-4">Vehicle</th>
                  <th className="px-3 py-2 lg:px-6 lg:py-4">Checkpost</th>
                  <th className="px-3 py-2 lg:px-6 lg:py-4">Driver</th>
                  <th className="px-3 py-2 lg:px-6 lg:py-4">Phone</th>
                  <th className="px-3 py-2 lg:px-6 lg:py-4">Status</th>
                  <th className="px-3 py-2 lg:px-6 lg:py-4 text-center">Challans</th>
                  <th className="px-3 py-2 lg:px-6 lg:py-4 text-right">Pending</th>
                  <th className="px-3 py-2 lg:px-6 lg:py-4 text-right">Time</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={8} className="px-3 py-4 lg:px-6 lg:py-8 text-center text-[#92a4c9] animate-pulse">
                      Loading…
                    </td>
                  </tr>
                ) : logs.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-3 py-4 lg:px-6 lg:py-8 text-center text-[#92a4c9]">
                      No logs found
                    </td>
                  </tr>
                ) : (
                  logs.map(log => (
                    <tr key={log.id} className="border-t border-[#232f48] hover:bg-[#232f48]/50 even:bg-[#111722]/30">
                      <td className="px-3 py-2 lg:px-6 lg:py-3 font-mono">{log.vehicle_no}</td>
                      <td className="px-3 py-2 lg:px-6 lg:py-3 text-[#92a4c9]">{log.checkpost_id || '—'}</td>
                      <td className="px-3 py-2 lg:px-6 lg:py-3">{log.driver_name || '—'}</td>
                      <td className="px-3 py-2 lg:px-6 lg:py-3 font-mono">{log.driver_phone || '—'}</td>
                      <td className="px-3 py-2 lg:px-6 lg:py-3">
                        <span className={`px-2 py-1 rounded text-[10px] lg:text-xs font-bold ${
                          log.status === 'flagged'
                            ? 'bg-red-500/10 text-red-400'
                            : log.status === 'pending'
                            ? 'bg-yellow-500/10 text-yellow-400'
                            : 'bg-green-500/10 text-green-400'
                        }`}>
                          {(log.status || '—').toUpperCase()}
                        </span>
                      </td>
                      <td className="px-3 py-2 lg:px-6 lg:py-3 text-center">
                        {log.echallan_summary?.challan_count || 0}
                      </td>
                      <td className="px-3 py-2 lg:px-6 lg:py-3 text-right">
                        ₹ {Number(log.echallan_summary?.total_pending_amount || 0).toLocaleString()}
                      </td>
                      <td className="px-3 py-2 lg:px-6 lg:py-3 text-right text-[#92a4c9] leading-tight">
                        {(() => { const t = formatAudit(log.timestamp); return (<><span className="block text-[10px] lg:text-xs">IST: {t.ist}</span><span className="block text-[8px] lg:text-[10px] text-gray-500">UTC: {t.utc}</span></>); })()}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* PAGINATION */}
          <div className="flex flex-col sm:flex-row items-center justify-between p-4 border-t border-[#232f48] gap-4">
            <span className="text-sm text-[#92a4c9]">
              Page {page} of {totalPages}
            </span>

            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                disabled={page === 1}
                onClick={() => setPage(p => p - 1)}
                className="px-3 py-1 rounded bg-[#111722] disabled:opacity-50"
              >
                Prev
              </button>
              <button
                disabled={page === totalPages}
                onClick={() => setPage(p => p + 1)}
                className="px-3 py-1 rounded bg-[#111722] disabled:opacity-50"
              >
                Next
              </button>

              <button
                onClick={handleExport}
                className="sm:ml-4 px-4 py-1 rounded bg-primary font-bold whitespace-nowrap"
              >
                Export CSV
              </button>
            </div>
          </div>
        </div>

      </main>
    </div>
    </AdminLayout>
  );
};

export default Logs;
