
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import { adminLogin } from '../../services/api';
import logo from '../../images/kamareddy police logo.png';




const Login: React.FC = () => {
  const [officerId, setOfficerId] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

const handleLogin = async (e: React.FormEvent) => {
  e.preventDefault();
  setLoading(true);

  try {
    const res = await adminLogin(officerId, password);

    login(res.token, {
      id: res.admin.username,
      name: res.admin.username,
      role: res.admin.role,
      badgeNumber: ''
    });

    navigate('/admin/dashboard');
  } catch (err) {
    alert('Invalid credentials');
  } finally {
    setLoading(false);
  }
};



  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-white font-display antialiased min-h-screen flex flex-col overflow-hidden">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#1a2333] via-background-dark to-background-dark opacity-80"></div>
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50"></div>
      </div>
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-4 py-10 w-full">
        <div className="w-full max-w-[440px] flex flex-col">
          <div className="mb-8 flex flex-col items-center text-center">
           <div className="mb-6 flex items-center justify-center">
  <div className="
    relative
    flex items-center justify-center
    rounded-full
    bg-white
    ring-2 ring-black-900/80
    shadow-xl
    w-20 h-20
    sm:w-24 sm:h-24
  ">
    <img
  src={logo}
  alt="Kamareddy Police Logo"
  className="
    
    w-16 h-16
    md:w-20 md:h-20
    object-contain
  "
/>

  </div>
</div>

            <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Admin Access Portal</h1>
            <p className="text-slate-400 text-sm font-medium uppercase tracking-wider">KAVACH V1 • Restricted Area</p>
          </div>
          <div className="rounded-2xl border border-[#2d3a52] bg-[#161e2e]/90 backdrop-blur-xl shadow-2xl p-8 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
            <form onSubmit={handleLogin} className="flex flex-col gap-5">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300" htmlFor="officer-id">Officer ID / Email</label>
                <div className="relative flex items-center">
                  <span className="material-symbols-outlined absolute left-4 text-slate-500 text-[20px]">badge</span>
                  <input
                    className="w-full rounded-lg bg-[#0d121c] border border-[#2d3a52] text-white placeholder-slate-600 pl-11 pr-4 py-3.5 focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-200 outline-none"
                    id="officer-id"
                    placeholder="Enter ID number"
                    type="text"
                    value={officerId}
                    onChange={(e) => setOfficerId(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-slate-300" htmlFor="password">Password</label>
                </div>
                <div className="relative flex items-center">
                  <span className="material-symbols-outlined absolute left-4 text-slate-500 text-[20px]">lock</span>
                  <input
                    className="w-full rounded-lg bg-[#0d121c] border border-[#2d3a52] text-white placeholder-slate-600 pl-11 pr-12 py-3.5 focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-200 outline-none"
                    id="password"
                    placeholder="••••••••"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    className="absolute right-4 text-slate-500 hover:text-slate-300 transition-colors flex items-center justify-center focus:outline-none"
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    <span className="material-symbols-outlined text-[20px]">{showPassword ? 'visibility_off' : 'visibility'}</span>
                  </button>
                </div>
                <div className="flex justify-end pt-1">
                  <a className="text-xs font-medium text-primary hover:text-blue-400 transition-colors" href="#">Forgot Password?</a>
                </div>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="mt-2 w-full bg-primary hover:bg-blue-600 active:bg-blue-700 text-white font-semibold py-3.5 rounded-lg shadow-lg shadow-blue-900/20 transition-all duration-200 flex items-center justify-center gap-2 group-hover:shadow-blue-900/40"
              >
                <span className="material-symbols-outlined text-[20px]">login</span>
                {loading ? 'Securing Access...' : 'Secure Login'}
              </button>
            </form>
            <div className="mt-6 pt-5 border-t border-[#2d3a52] flex flex-col items-center gap-2">
              <div className="flex items-center gap-2 text-emerald-500/80 bg-emerald-950/30 px-3 py-1.5 rounded-full border border-emerald-900/50">
                <span className="material-symbols-outlined text-[16px]">verified_user</span>
                <span className="text-xs font-medium tracking-wide">256-bit SSL Encrypted</span>
              </div>
            </div>
          </div>
          <p className="mt-8 text-center text-xs text-slate-500 max-w-[320px] mx-auto leading-relaxed">
            Unauthorized access to this system is strictly prohibited and subject to prosecution under applicable laws.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
