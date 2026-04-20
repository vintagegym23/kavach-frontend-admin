import React from 'react';
import AdminLayout from '../components/AdminLayout';

const HelpCenter: React.FC = () => (
  <AdminLayout>
    <div className="max-w-2xl mx-auto py-8 md:py-12 px-4 md:px-6">
      <h1 className="text-3xl font-black mb-2">Help Center</h1>
      <p className="text-slate-400 mb-8">Contact KAVACH technical support for assistance.</p>

      <div className="bg-white dark:bg-[#1a2430] border border-slate-200 dark:border-slate-700 rounded-xl divide-y divide-slate-100 dark:divide-slate-700">
        <div className="flex items-center gap-4 p-5">
          <span className="material-symbols-outlined text-primary text-[28px]">phone</span>
          <div>
            <p className="text-xs text-slate-400 uppercase tracking-wider mb-0.5">Phone</p>
            <p className="font-semibold text-lg">+91 6281055415</p>
            <p className="text-xs text-slate-400">Working hours: 10 AM – 5 PM</p>
          </div>
        </div>

        <div className="flex items-center gap-4 p-5">
          <span className="material-symbols-outlined text-primary text-[28px]">mail</span>
          <div>
            <p className="text-xs text-slate-400 uppercase tracking-wider mb-0.5">Email</p>
            <a
              href="mailto:contact@claratechitsolutions.com"
              className="font-semibold text-base sm:text-lg hover:text-primary transition-colors break-all"
            >
              contact@claratechitsolutions.com
            </a>
          </div>
        </div>

        <div className="flex items-center gap-4 p-5">
          <span className="material-symbols-outlined text-primary text-[28px]">language</span>
          <div>
            <p className="text-xs text-slate-400 uppercase tracking-wider mb-0.5">Website</p>
            <a
              href="https://www.claratechitsolutions.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-lg hover:text-primary transition-colors"
            >
              www.claratechitsolutions.com
            </a>
          </div>
        </div>

        <div className="flex items-center gap-4 p-5">
          <span className="material-symbols-outlined text-primary text-[28px]">schedule</span>
          <div>
            <p className="text-xs text-slate-400 uppercase tracking-wider mb-0.5">Working Hours</p>
            <p className="font-semibold text-lg">10:00 AM – 5:00 PM</p>
            <p className="text-xs text-slate-400">Monday to Saturday</p>
          </div>
        </div>
      </div>

      <p className="text-xs text-slate-500 mt-6 text-center">
        KAVACH V1 — Developed by Claratech IT Solutions PVT LTD
      </p>
    </div>
  </AdminLayout>
);

export default HelpCenter;
