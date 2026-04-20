import React, { useEffect, useState } from 'react';
import { getTickets, updateTicketStatus } from '../../services/api';
import AdminLayout from '../components/AdminLayout';
import { formatAudit } from '../utils/time';

type Ticket = {
  id: number;
  checkpost_id: string;
  location: string;
  issue_type: string;
  description: string;
  status: 'active' | 'closed';
  created_at: string;
};

const Tickets: React.FC = () => {
  const [view, setView] = useState<'active' | 'closed'>('active');
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchTickets = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getTickets(view);
      setTickets(data || []);
    } catch (err) {
      setError('Failed to load tickets. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchTickets(); }, [view]);

  const toggleStatus = async (ticket: Ticket) => {
    const next = ticket.status === 'active' ? 'closed' : 'active';
    try {
      await updateTicketStatus(ticket.id, next);
      fetchTickets();
    } catch (err) {
      setError('Failed to update ticket status. Please try again.');
    }
  };

  return (
    <AdminLayout>
      <div className="max-w-5xl mx-auto py-8 px-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-black">Support Tickets</h1>
          <div className="flex gap-2">
            <button
              onClick={() => setView('active')}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
                view === 'active' ? 'bg-primary text-white' : 'border border-slate-700 text-slate-300 hover:bg-slate-800'
              }`}
            >
              Active
            </button>
            <button
              onClick={() => setView('closed')}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
                view === 'closed' ? 'bg-primary text-white' : 'border border-slate-700 text-slate-300 hover:bg-slate-800'
              }`}
            >
              Closed
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-4 px-4 py-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm flex justify-between items-center">
            <span>{error}</span>
            <button onClick={() => setError('')} className="ml-4 text-red-300 hover:text-white text-lg leading-none">&times;</button>
          </div>
        )}

        <div className="bg-[#192233] rounded-xl border border-[#232f48] overflow-hidden w-full">
          <div className="w-full overflow-x-auto">
            <table className="w-full text-xs lg:text-sm whitespace-nowrap min-w-[600px] lg:min-w-[800px]">
              <thead className="bg-[#111722] text-[#92a4c9] uppercase text-[10px] lg:text-xs sticky top-0 z-10">
                <tr>
                  <th className="px-3 py-2 lg:px-5 lg:py-4 text-left">Checkpost ID</th>
                  <th className="px-3 py-2 lg:px-5 lg:py-4 text-left">Location</th>
                  <th className="px-3 py-2 lg:px-5 lg:py-4 text-left">Issue</th>
                  <th className="px-3 py-2 lg:px-5 lg:py-4 text-left">Description</th>
                  <th className="px-3 py-2 lg:px-5 lg:py-4 text-left">Created</th>
                  <th className="px-3 py-2 lg:px-5 lg:py-4 text-center">Status</th>
                  <th className="px-3 py-2 lg:px-5 lg:py-4 text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                {loading && (
                  <tr>
                    <td colSpan={7} className="px-3 py-4 lg:px-5 lg:py-8 text-center text-[#92a4c9]">Loading...</td>
                  </tr>
                )}
                {!loading && tickets.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-3 py-4 lg:px-5 lg:py-8 text-center text-[#92a4c9]">
                      No {view} tickets
                    </td>
                  </tr>
                )}
                {tickets.map(t => (
                  <tr key={t.id} className="border-t border-[#232f48] hover:bg-[#232f48]/40 even:bg-[#111722]/30">
                    <td className="px-3 py-2 lg:px-5 lg:py-3 font-mono">{t.checkpost_id}</td>
                    <td className="px-3 py-2 lg:px-5 lg:py-3 text-[#92a4c9]">{t.location || '—'}</td>
                    <td className="px-3 py-2 lg:px-5 lg:py-3 font-medium">{t.issue_type}</td>
                    <td className="px-3 py-2 lg:px-5 lg:py-3 text-[#92a4c9] max-w-[150px] lg:max-w-xs truncate">{t.description || '—'}</td>
                    <td className="px-3 py-2 lg:px-5 lg:py-3 text-[10px] lg:text-xs text-[#92a4c9] leading-tight">
                      {(() => { const ts = formatAudit(t.created_at); return (<><span className="block">IST: {ts.ist}</span><span className="block text-[8px] lg:text-[10px] text-gray-500">UTC: {ts.utc}</span></>); })()}
                    </td>
                    <td className="px-3 py-2 lg:px-5 lg:py-3 text-center">
                      <span className={`px-2 py-1 rounded text-[10px] lg:text-xs font-bold ${
                        t.status === 'active'
                          ? 'bg-red-500/10 text-red-400'
                          : 'bg-green-500/10 text-green-400'
                      }`}>
                        {t.status.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-3 py-2 lg:px-5 lg:py-3 text-center">
                      <button
                        onClick={() => toggleStatus(t)}
                        className="px-3 py-1 rounded text-[10px] lg:text-xs font-bold border border-[#324467] hover:bg-[#232f48] transition-colors whitespace-nowrap"
                      >
                        {t.status === 'active' ? 'Close' : 'Reopen'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Tickets;
