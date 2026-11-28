import React, { useState, useEffect } from 'react';
import { reportService } from '../services/reports';
import { DailyReport, MonthlyReport } from '../types';
import { useTranslation } from '../i18n/LanguageContext';
import {
  BarChart3,
  Calendar,
  Printer,
  IndianRupee,
  TrendingUp,
  CheckCircle,
  ArrowDownCircle,
  ArrowUpCircle
} from 'lucide-react';

export const ReportsPage: React.FC = () => {
  const { t, language } = useTranslation();
  const [viewMode, setViewMode] = useState<'DAILY' | 'MONTHLY'>('DAILY');
  
  // Date pickers
  const todayStr = new Date().toISOString().split('T')[0];
  const [selectedDate, setSelectedDate] = useState<string>(todayStr);
  const [selectedMonth, setSelectedMonth] = useState<number>(new Date().getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState<number>(new Date().getFullYear());

  const [dailyReport, setDailyReport] = useState<DailyReport | null>(null);
  const [monthlyReport, setMonthlyReport] = useState<MonthlyReport | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchReport = async () => {
      try {
        setLoading(true);
        if (viewMode === 'DAILY') {
          const d = await reportService.getDaily(selectedDate);
          setDailyReport(d);
        } else {
          const m = await reportService.getMonthly(selectedYear, selectedMonth);
          setMonthlyReport(m);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchReport();
  }, [viewMode, selectedDate, selectedMonth, selectedYear]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300 max-w-2xl mx-auto">
      
      {/* Title & Print Action */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-[#17243A] flex items-center space-x-2">
            <BarChart3 className="w-6 h-6 text-[#C6A66B]" />
            <span>{t.navReports}</span>
          </h2>
          <p className="text-xs text-[#788394] font-medium mt-0.5">
            {language === 'kn' ? 'ದೈನಂದಿನ ಹಾಗೂ ಮಾಸಿಕ ಲೆಕ್ಕಪತ್ರ ವರದಿಗಳು' : 'Daily cash ledger & monthly balance sheet'}
          </p>
        </div>

        <button
          onClick={handlePrint}
          className="p-2.5 rounded-xl bg-white hover:bg-slate-100 text-[#17243A] border border-[#E5E7EB] shadow-xs transition-colors flex items-center space-x-1 text-xs font-bold"
        >
          <Printer className="w-4 h-4 text-[#C6A66B]" />
          <span className="hidden sm:inline">Print</span>
        </button>
      </div>

      {/* Switcher & Date Controls */}
      <div className="studio-card p-4 space-y-3">
        <div className="flex p-1 bg-[#F5F4F0] rounded-xl border border-[#E5E7EB]">
          <button
            onClick={() => setViewMode('DAILY')}
            className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${
              viewMode === 'DAILY' ? 'bg-white text-[#17243A] shadow-xs' : 'text-[#788394]'
            }`}
          >
            {language === 'kn' ? 'ದೈನಂದಿನ ಖಾತೆ (Daily)' : 'Daily Ledger'}
          </button>
          <button
            onClick={() => setViewMode('MONTHLY')}
            className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${
              viewMode === 'MONTHLY' ? 'bg-white text-[#17243A] shadow-xs' : 'text-[#788394]'
            }`}
          >
            {language === 'kn' ? 'ಮಾಸಿಕ ಲೆಕ್ಕ (Monthly)' : 'Monthly Summary'}
          </button>
        </div>

        {/* Date / Month Picker */}
        <div className="flex items-center justify-center pt-1">
          {viewMode === 'DAILY' ? (
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="px-3.5 py-2 bg-[#F5F4F0] border border-[#E5E7EB] rounded-xl text-xs font-bold text-[#17243A] focus:outline-none focus:ring-2 focus:ring-[#C6A66B]"
            />
          ) : (
            <div className="flex space-x-2">
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
                className="px-3.5 py-2 bg-[#F5F4F0] border border-[#E5E7EB] rounded-xl text-xs font-bold text-[#17243A]"
              >
                {Array.from({ length: 12 }, (_, i) => (
                  <option key={i + 1} value={i + 1}>
                    {new Date(2000, i).toLocaleString('default', { month: 'long' })}
                  </option>
                ))}
              </select>
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(parseInt(e.target.value))}
                className="px-3.5 py-2 bg-[#F5F4F0] border border-[#E5E7EB] rounded-xl text-xs font-bold text-[#17243A]"
              >
                {[2024, 2025, 2026, 2027].map((y) => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
            </div>
          )}
        </div>
      </div>

      {/* Loading state */}
      {loading ? (
        <div className="py-20 text-center text-[#788394] font-bold text-sm">{t.loading}</div>
      ) : (
        <div className="space-y-4">
          
          {/* DAILY VIEW */}
          {viewMode === 'DAILY' && dailyReport && (
            <div className="space-y-4">
              <div className="studio-card p-6 bg-gradient-to-r from-[#17243A] to-[#233653] text-white border border-[#C6A66B]/30 text-center">
                <span className="text-[11px] font-bold text-[#E8D9B8] uppercase tracking-wider block">
                  {t.todayNetCash} ({dailyReport.date || dailyReport.report_date})
                </span>
                <p className={`text-3xl font-black mt-1 ${(dailyReport.net_cash ?? dailyReport.net_cash_movement ?? 0) >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  ₹{(dailyReport.net_cash ?? dailyReport.net_cash_movement ?? 0)}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <div className="studio-card p-4 border-l-4 border-l-emerald-600">
                  <span className="text-[10px] font-bold text-emerald-800 uppercase block">{t.todayReceived}</span>
                  <span className="text-xl font-black text-emerald-800 mt-1 block">₹{dailyReport.total_received ?? dailyReport.total_payments_collected ?? 0}</span>
                </div>

                <div className="studio-card p-4 border-l-4 border-l-rose-500">
                  <span className="text-[10px] font-bold text-rose-700 uppercase block">{t.todayExpenses}</span>
                  <span className="text-xl font-black text-rose-600 mt-1 block">₹{dailyReport.total_expenses ?? 0}</span>
                </div>
              </div>
            </div>
          )}

          {/* MONTHLY VIEW */}
          {viewMode === 'MONTHLY' && monthlyReport && (
            <div className="space-y-4">
              <div className="studio-card p-6 bg-gradient-to-r from-[#17243A] to-[#233653] text-white border border-[#C6A66B]/30 text-center">
                <span className="text-[11px] font-bold text-[#E8D9B8] uppercase tracking-wider block">
                  Net Monthly Studio Profit ({monthlyReport.month}/{monthlyReport.year})
                </span>
                <p className={`text-3xl font-black mt-1 ${(monthlyReport.net_profit ?? 0) >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  ₹{monthlyReport.net_profit ?? 0}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="studio-card p-3.5">
                  <span className="text-[10px] font-bold text-[#788394] uppercase block">Collections</span>
                  <span className="text-base font-black text-emerald-700 mt-1 block">₹{monthlyReport.total_income ?? monthlyReport.total_collected ?? monthlyReport.total_revenue ?? 0}</span>
                </div>
                <div className="studio-card p-3.5">
                  <span className="text-[10px] font-bold text-[#788394] uppercase block">Expenses</span>
                  <span className="text-base font-black text-rose-600 mt-1 block">₹{monthlyReport.total_expenses ?? 0}</span>
                </div>
                <div className="studio-card p-3.5">
                  <span className="text-[10px] font-bold text-[#788394] uppercase block">Orders</span>
                  <span className="text-base font-black text-[#17243A] mt-1 block">{monthlyReport.total_orders_count ?? monthlyReport.total_orders ?? 0}</span>
                </div>
              </div>
            </div>
          )}

        </div>
      )}

    </div>
  );
};
