import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getTicketCount } from '../../services/api';

const AdminNavbar: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeTickets, setActiveTickets] = useState(0);

  useEffect(() => {
    getTicketCount().then(setActiveTickets).catch(() => {});
    const interval = setInterval(() => {
      getTicketCount().then(setActiveTickets).catch(() => {});
    }, 60_000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="h-16 w-full flex items-center justify-between px-6 bg-[#0e1524] border-b border-slate-800">
      {/* Left */}
      <div className="hidden md:flex items-center gap-4 text-sm text-slate-400">
        <span
          onClick={() => navigate('/admin/help')}
          className="hover:text-white cursor-pointer transition-colors"
        >
          Help Center
        </span>
      </div>

      {/* Right */}
      <div className="flex items-center gap-4 ml-auto">
        {/* Bell → Tickets */}
        <button
          className="relative"
          onClick={() => navigate('/admin/tickets')}
          title="Support Tickets"
        >
          <span className="material-symbols-outlined text-slate-400 hover:text-white transition-colors">
            notifications
          </span>
          {activeTickets > 0 && (
            <span className="absolute -top-0.5 -right-0.5 size-2 bg-red-500 rounded-full" />
          )}
        </button>

        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-white text-sm font-bold select-none">
            {user?.name?.charAt(0).toUpperCase() || 'A'}
          </div>
          <span className="hidden md:block text-sm text-slate-300 font-medium">
            {user?.name || 'Admin'}
          </span>
        </div>
      </div>
    </header>
  );
};

export default AdminNavbar;
