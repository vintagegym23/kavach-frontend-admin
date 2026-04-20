import React, { useCallback, useEffect, useState } from 'react';
import { getReportsExport } from '../../services/api';
import AdminLayout from '../components/AdminLayout';

/* Dates computed inside the component so they are always fresh */
function todayISO() {
  return new Date().toISOString().split('T')[0];
}
function monthStartISO() {
  const t = todayISO();
  return t.slice(0, 8) + '01';
}

type ReportRow = {
  checkpost_id: string;
  location?: string;
  name?: string;
  t_vehicles: number;
  t_suspects_checked: number;
  t_suspects_traced: number;
  t_dd_checked: number;
  t_dd_cases: number;
  t_wrong_plate: number;
  t_challans_paid: number;
  t_detained: number;
  t_property_seized: number;
  c_vehicles: number;
  c_suspects_checked: number;
  c_suspects_traced: number;
  c_dd_cases: number;
  c_wrong_plate: number;
  c_challans_paid: number;
  c_detained: number;
  c_property_seized: number;
  p_vehicles: number;
  p_suspects_checked: number;
  p_suspects_traced: number;
  p_dd_cases: number;
  p_wrong_plate: number;
  p_challans_paid: number;
  p_detained: number;
  p_property_seized: number;
};

const Reports: React.FC = () => {
  const [startDate, setStartDate] = useState(monthStartISO);
  const [endDate, setEndDate] = useState(todayISO);
  const [data, setData] = useState<ReportRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await getReportsExport(startDate, endDate);
      setData(res.data || []);
    } catch {
      setError('Failed to load report. Check your connection and try again.');
    } finally {
      setLoading(false);
    }
  }, [startDate, endDate]);

  /* Auto-fetch whenever date range changes */
  useEffect(() => { fetchData(); }, [fetchData]);

  const exportCSV = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await getReportsExport(startDate, endDate);
      const rows: ReportRow[] = res.data || [];
      setData(rows);

      const headers = [
        'Sl.No', 'PS Limits', 'Place of Nakabandhi',
        'Today: Vehicles Checked', 'Today: Suspects Checked Popilon', 'Today: Suspects Traced Popilon',
        'Today: Drunken Drive Checked', 'Today: Drunken Drive Cases', 'Today: Wrong/No Number Plate',
        'Today: Pending Challans Paid', 'Today: Vehicles Detained', 'Today: Property Seized',
        'Cumulative: Vehicles Checked', 'Cumulative: Suspects Checked', 'Cumulative: Suspects Traced',
        'Cumulative: Drunken Drive Cases', 'Cumulative: Wrong/No Plate', 'Cumulative: Pending Challans Paid',
        'Cumulative: Vehicles Detained', 'Cumulative: Property Seized',
        'Cumulative as on Yesterday: Vehicles Checked', 'Cumulative as on Yesterday: Suspects Checked',
        'Cumulative as on Yesterday: Suspects Traced', 'Cumulative as on Yesterday: Drunken Drive Cases',
        'Cumulative as on Yesterday: Wrong/No Plate', 'Cumulative as on Yesterday: Pending Challans Paid',
        'Cumulative as on Yesterday: Vehicles Detained', 'Cumulative as on Yesterday: Property Seized'
      ];

      const csvRows = [
        headers,
        ...rows.map((r, idx) => [
          idx + 1,
          r.location || r.checkpost_id,
          r.name || r.checkpost_id,
          r.t_vehicles, r.t_suspects_checked, r.t_suspects_traced,
          r.t_dd_checked, r.t_dd_cases, r.t_wrong_plate,
          r.t_challans_paid, r.t_detained, r.t_property_seized,
          r.c_vehicles, r.c_suspects_checked, r.c_suspects_traced,
          r.c_dd_cases, r.c_wrong_plate, r.c_challans_paid,
          r.c_detained, r.c_property_seized,
          r.p_vehicles, r.p_suspects_checked, r.p_suspects_traced,
          r.p_dd_cases, r.p_wrong_plate, r.p_challans_paid,
          r.p_detained, r.p_property_seized
        ])
      ];

      const csv = csvRows.map(r => r.map(v => `"${v ?? ''}"`).join(',')).join('\n');
      const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `kavach_report_${startDate}_${endDate}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      setError('Export failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminLayout>
      <div className="bg-background-light dark:bg-background-dark min-h-screen text-white">
        <main className="px-4 md:px-6 lg:px-20 py-6 md:py-8 max-w-[1400px] mx-auto">

          {/* FILTERS */}
          <div className="bg-[#192233] p-5 rounded-xl border border-[#324467] mb-6">
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 sm:items-end">
              <div className="flex flex-col gap-1">
                <label className="text-xs text-[#92a4c9]">From Date</label>
                <input
                  type="date"
                  className="bg-[#111722] border border-[#324467] text-white rounded-lg p-2.5 w-full sm:w-auto"
                  value={startDate}
                  max={endDate}
                  onChange={e => setStartDate(e.target.value)}
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs text-[#92a4c9]">To Date</label>
                <input
                  type="date"
                  className="bg-[#111722] border border-[#324467] text-white rounded-lg p-2.5 w-full sm:w-auto"
                  value={endDate}
                  min={startDate}
                  max={todayISO()}
                  onChange={e => setEndDate(e.target.value)}
                />
              </div>
              <button
                onClick={exportCSV}
                disabled={loading}
                className="px-6 py-2.5 bg-primary hover:bg-blue-600 rounded-lg font-bold disabled:opacity-50 w-full sm:w-auto"
              >
                {loading ? 'Loading…' : 'Export as CSV'}
              </button>
              <button
                onClick={fetchData}
                disabled={loading}
                className="px-6 py-2.5 border border-[#324467] hover:bg-[#232f48] rounded-lg font-bold disabled:opacity-50 w-full sm:w-auto"
              >
                Refresh
              </button>
            </div>
          </div>

          {/* ERROR */}
          {error && (
            <div className="mb-4 flex items-center gap-3 bg-red-900/30 border border-red-700 rounded-xl px-5 py-3">
              <span className="material-symbols-outlined text-red-400 text-[20px]">error</span>
              <p className="text-red-400 text-sm flex-1">{error}</p>
              <button
                onClick={fetchData}
                className="text-xs px-3 py-1 rounded bg-red-700 hover:bg-red-600 text-white font-semibold"
              >
                Retry
              </button>
            </div>
          )}

          {/* TABLE */}
          <div className="bg-[#192233] rounded-xl border border-[#324467] overflow-x-auto">
            <table className="w-full text-sm whitespace-nowrap">
              <thead className="bg-[#111722] uppercase text-[#92a4c9]">
                <tr>
                  <th className="px-4 py-4 text-left">#</th>
                  <th className="px-4 py-4 text-left">Checkpost</th>
                  <th className="px-4 py-4 text-left">Location</th>
                  <th className="px-4 py-4 text-center">Today Vehicles</th>
                  <th className="px-4 py-4 text-center">Suspects Checked</th>
                  <th className="px-4 py-4 text-center">Suspects Traced</th>
                  <th className="px-4 py-4 text-center">DD Checked</th>
                  <th className="px-4 py-4 text-center text-red-400">DD Cases</th>
                  <th className="px-4 py-4 text-center">Wrong Plate</th>
                  <th className="px-4 py-4 text-center">Challans</th>
                  <th className="px-4 py-4 text-center">Detained</th>
                  <th className="px-4 py-4 text-center text-blue-400">Cumul. Vehicles</th>
                  <th className="px-4 py-4 text-center">Cumul. Detained</th>
                </tr>
              </thead>
              <tbody>
                {loading && data.length === 0 ? (
                  <tr>
                    <td colSpan={13} className="text-center py-10 text-[#92a4c9] animate-pulse">
                      Loading…
                    </td>
                  </tr>
                ) : !loading && data.length === 0 && !error ? (
                  <tr>
                    <td colSpan={13} className="text-center py-10 text-[#92a4c9]">
                      No data for selected period
                    </td>
                  </tr>
                ) : (
                  data.map((row, idx) => (
                    <tr key={row.checkpost_id} className="border-t border-[#324467] hover:bg-[#1f2b40]">
                      <td className="px-4 py-3 text-[#92a4c9]">{idx + 1}</td>
                      <td className="px-4 py-3 font-mono">{row.checkpost_id}</td>
                      <td className="px-4 py-3">{row.location || '—'}</td>
                      <td className="px-4 py-3 text-center">{row.t_vehicles ?? 0}</td>
                      <td className="px-4 py-3 text-center">{row.t_suspects_checked ?? 0}</td>
                      <td className="px-4 py-3 text-center">{row.t_suspects_traced ?? 0}</td>
                      <td className="px-4 py-3 text-center">{row.t_dd_checked ?? 0}</td>
                      <td className="px-4 py-3 text-center text-red-400">{row.t_dd_cases ?? 0}</td>
                      <td className="px-4 py-3 text-center">{row.t_wrong_plate ?? 0}</td>
                      <td className="px-4 py-3 text-center">{row.t_challans_paid ?? 0}</td>
                      <td className="px-4 py-3 text-center">{row.t_detained ?? 0}</td>
                      <td className="px-4 py-3 text-center text-blue-400">{row.c_vehicles ?? 0}</td>
                      <td className="px-4 py-3 text-center">{row.c_detained ?? 0}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <p className="text-xs text-[#92a4c9] mt-4 text-center">
            Export CSV includes full Today, Cumulative, and Cumulative as on Yesterday columns.
          </p>
        </main>
      </div>
    </AdminLayout>
  );
};

export default Reports;
