import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import logo from '../../images/kamareddy police logo.png';


const navItemClass = ({ isActive }: { isActive: boolean }) =>
  `flex items-center gap-3 px-4 py-2.5 rounded-lg transition-colors text-sm font-medium
   ${
     isActive
       ? 'bg-primary text-white'
       : 'text-slate-400 hover:text-white hover:bg-slate-800'
   }`;

const AdminSidebar: React.FC = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <aside className="w-64 min-h-screen bg-gradient-to-b from-[#0c1320] to-[#0a101a] border-r border-slate-800 flex flex-col">
      {/* Logo */}
      <div className="px-6 py-6 flex items-center gap-3">
        <div className="w-11 h-11 rounded-full bg-white ring-1 ring-gray-700/60 shadow-sm flex items-center justify-center">
  <img
    src={logo}
    alt="Kamareddy Police Logo"
    className="w-8 h-auto"
  />
</div>

        <div>
          <h1 className="text-white font-bold tracking-tight">KAVACH</h1>
          <p className="text-xs text-slate-400">Command Center</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-1 px-3">
        <NavLink to="/admin/dashboard" className={navItemClass}>
          <span className="material-symbols-outlined text-[20px]">dashboard</span>
          Dashboard
        </NavLink>

        <NavLink to="/admin/monitor" className={navItemClass}>
          <span className="material-symbols-outlined text-[20px]">videocam</span>
          Live Monitoring
        </NavLink>

        <NavLink to="/admin/logs" className={navItemClass}>
          <span className="material-symbols-outlined text-[20px]">assignment_late</span>
          Incident Logs
        </NavLink>

        <NavLink to="/admin/reports" className={navItemClass}>
          <span className="material-symbols-outlined text-[20px]">bar_chart</span>
          Reports
        </NavLink>

        <NavLink to="/admin/settings" className={navItemClass}>
          <span className="material-symbols-outlined text-[20px]">settings</span>
          System Settings
        </NavLink>

        <NavLink to="/admin/tickets" className={navItemClass}>
          <span className="material-symbols-outlined text-[20px]">confirmation_number</span>
          Tickets
        </NavLink>

        <NavLink to="/admin/help" className={navItemClass}>
          <span className="material-symbols-outlined text-[20px]">help</span>
          Help Center
        </NavLink>
      </nav>

      {/* Footer */}
      <div className="mt-auto p-4">
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 rounded-lg border border-slate-700 py-2 text-sm font-medium text-red-400 hover:bg-red-500/10 transition"
        >
          <span className="material-symbols-outlined text-[18px]">logout</span>
          Sign Out
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;
