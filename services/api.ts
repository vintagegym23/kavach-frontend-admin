import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
// import { store } from './loadingStore';




const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000, // ✅ 10 second safety timeout
  headers: {
    'Content-Type': 'application/json'
  }
});

// 🔐 Attach token to every request
api.interceptors.request.use(config => {
  const token = sessionStorage.getItem('kavach_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// 🚪 Auto logout on 401 (Hard redirect)
api.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) {
      sessionStorage.removeItem('kavach_token');
      sessionStorage.removeItem('kavach_user');

      // ✅ HARD reload instead of hash redirect
      window.location.href = '/#/admin/login';
    }
    return Promise.reject(err);
  }
);

// ---------------- ADMIN APIs ----------------

export const adminLogin = async (username: string, password: string) => {
  const res = await api.post('/auth/admin/login', { username, password });
  return res.data;
};

export const getTodayStats = async () => {
  const res = await api.get('/admin/stats/today');
  return res.data.data;
};

export const getLiveStats = async () => {
  const res = await api.get('/admin/stats/live');
  return res.data.data;
};

export const getAdminLogs = async (params: any) => {
  const res = await api.get('/admin/logs', { params });
  return res.data;
};

export const getReports = async (startDate: string, endDate: string) => {
  const res = await api.get('/admin/reports', {
    params: { startDate, endDate }
  });
  return res.data.data;
};

export const getChallanTrend = async (days: number = 7) => {
  const res = await api.get(`/admin/challan-trend/${days}`);
  return res.data.data;
};

export const getCheckposts = async () => {
  const res = await api.get('/admin/checkposts');
  return res.data.data;
};

export const getChallansByCheckpost = async (date?: string) => {
  const res = await api.get('/admin/reports/challans-by-checkpost', {
    params: date ? { date } : {}
  });
  return res.data as { success: boolean; date: string; data: { checkpost_id: string; name: string; challan_count: number; total_amount: number }[] };
};

export const getReportsExport = async (startDate: string, endDate: string) => {
  const res = await api.get('/admin/reports/export', { params: { startDate, endDate } });
  return res.data;
};

export const getTicketCount = async () => {
  const res = await api.get('/admin/tickets/count');
  return res.data.count as number;
};

// ----------- Ticket APIs -----------

export const getTickets = async (status?: 'active' | 'closed') => {
  const res = await api.get('/tickets', { params: status ? { status } : {} });
  return res.data.data;
};

export const updateTicketStatus = async (id: number, status: 'active' | 'closed') => {
  const res = await api.patch(`/tickets/${id}/status`, { status });
  return res.data.ticket;
};

export default api;
