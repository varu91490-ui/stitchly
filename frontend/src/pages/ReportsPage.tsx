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
    <div className="space-y-5 animate-fadeIn max-w-2xl mx-auto">
      
      {/* Title & Print Action */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-[#29213D] flex items-center space-x-2">
            <BarChart3 className="w-6 h-6 text-[#7653C9]" />
            <span>{t.navReports}</span>
          </h2>
          <p className="text-xs text-slate-500 font-semibold">{t.appTagline}</p>
        </div>

        <button
          onClick={handlePrint}
          className="px-3.5 py-2 bg-white hover:bg-[#F7F4FF] text-[#29213D] rounded-2xl border border-[#DDD0FF] font-bold text-xs flex items-center space-x-1.5 transition-colors shadow-sm active:scale-95"
        >
          <Printer className="w-4 h-4 text-[#7653C9]" />
          <span>Print / PDF</span>
        </button>
      </div>

      {/* Mode Switcher */}
      <div className="flex bg-[#F7F4FF] p-1 rounded-2xl border border-[#DDD0FF]">
        <button
          onClick={() => setViewMode('DAILY')}
          className={`flex-1 py-2 rounded-xl font-black text-xs sm:text-sm transition-all ${
            viewMode === 'DAILY' ? 'bg-[#7653C9] text-white shadow-sm' : 'text-slate-600 hover:text-[#29213D]'
          }`}
        >
          {language === 'kn' ? 'ದೈನಂದಿನ ವರದಿ (Daily)' : language === 'hi' ? 'दैनिक रिपोर्ट (Daily)' : 'Daily Ledger'}
        </button>
        <button
          onClick={() => setViewMode('MONTHLY')}
          className={`flex-1 py-2 rounded-xl font-black text-xs sm:text-sm transition-all ${
            viewMode === 'MONTHLY' ? 'bg-[#7653C9] text-white shadow-sm' : 'text-slate-600 hover:text-[#29213D]'
          }`}
        >
          {language === 'kn' ? 'ಮಾಸಿಕ ವರದಿ (Monthly)' : language === 'hi' ? 'मासिक रिपोर्ट (Monthly)' : 'Monthly Summary'}
        </button>
      </div>

      {/* Date Pickers */}
      <div className="royal-card p-4 shadow-royal flex items-center justify-between">
        <span className="text-xs font-bold text-[#29213D] flex items-center space-x-1.5">
          <Calendar className="w-4 h-4 text-[#7653C9]" />
          <span>{t.date}:</span>
        </span>
        {viewMode === 'DAILY' ? (
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="border border-[#DDD0FF] rounded-xl px-3 py-1.5 text-xs sm:text-sm font-semibold bg-[#F7F4FF] focus:outline-none focus:ring-2 focus:ring-[#7653C9] text-[#29213D]"
          />
        ) : (
          <div className="flex space-x-2">
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
              className="border border-[#DDD0FF] rounded-xl px-2 py-1.5 text-xs sm:text-sm font-semibold bg-[#F7F4FF] text-[#29213D]"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((m) => (
                <option key={m} value={m}>
                  {new Date(2026, m - 1, 1).toLocaleString(language === 'kn' ? 'kn-IN' : 'en-US', { month: 'short' })}
                </option>
              ))}
            </select>
            <input
              type="number"
              value={selectedYear}
              onChange={(e) => setSelectedYear(parseInt(e.target.value))}
              className="w-20 border border-[#DDD0FF] rounded-xl px-2 py-1.5 text-xs sm:text-sm font-semibold bg-[#F7F4FF] text-[#29213D]"
            />
          </div>
        )}
      </div>

      {/* Report Content */}
      {loading ? (
        <div className="py-12 text-center text-slate-400 font-bold">{t.loading}</div>
      ) : viewMode === 'DAILY' && dailyReport ? (
        <div className="space-y-4">
          
          {/* Daily Net Card */}
          <div className="royal-card p-5 shadow-royal bg-gradient-to-br from-[#F7F4FF] via-white to-white border-[#DDD0FF]">
            <span className="text-[11px] font-black uppercase tracking-wider text-slate-400">
              {t.todayNetCash}
            </span>
            <div className="flex justify-between items-end mt-1">
              <span className={`text-3xl font-black ${dailyReport.net_cash_movement >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                ₹{dailyReport.net_cash_movement.toLocaleString('en-IN')}
              </span>
              <span className="text-xs font-semibold text-slate-500">
                {dailyReport.report_date}
              </span>
            </div>
          </div>

          {/* Daily Metrics Breakdown */}
          <div className="grid grid-cols-2 gap-3">
            <div className="royal-card p-4 shadow-sm border-emerald-200">
              <span className="text-[11px] font-bold text-slate-500 block">{t.todayReceived}</span>
              <span className="text-xl font-black text-emerald-700 mt-1 block">
                ₹{dailyReport.total_payments_collected}
              </span>
            </div>
            <div className="royal-card p-4 shadow-sm border-rose-200">
              <span className="text-[11px] font-bold text-slate-500 block">{t.todayExpenses}</span>
              <span className="text-xl font-black text-rose-600 mt-1 block">
                ₹{dailyReport.total_expenses}
              </span>
            </div>
            <div className="royal-card p-4 shadow-sm border-[#DDD0FF]">
              <span className="text-[11px] font-bold text-slate-500 block">{language === 'kn' ? 'ಹೊಸ ವ್ಯಾಪಾರ' : 'New Bookings'}</span>
              <span className="text-xl font-black text-[#29213D] mt-1 block">
                ₹{dailyReport.total_order_value} ({dailyReport.total_orders_created} {language === 'kn' ? 'ಆರ್ಡರ್' : 'orders'})
              </span>
            </div>
            <div className="royal-card p-4 shadow-sm border-purple-200">
              <span className="text-[11px] font-bold text-slate-500 block">{t.statusDelivered}</span>
              <span className="text-xl font-black text-purple-700 mt-1 block">
                {dailyReport.orders_delivered_count}
              </span>
            </div>
          </div>

        </div>
      ) : viewMode === 'MONTHLY' && monthlyReport ? (
        <div className="space-y-4">
          
          {/* Monthly Net Profit */}
          <div className="royal-card p-5 shadow-royal bg-gradient-to-br from-[#F7F4FF] via-white to-white border-[#DDD0FF]">
            <span className="text-[11px] font-black uppercase tracking-wider text-slate-400">
              {language === 'kn' ? 'ತಿಂಗಳ ನಿವ್ವಳ ಲಾಭ' : language === 'hi' ? 'मासिक शुद्ध लाभ' : 'Monthly Net Profit'}
            </span>
            <div className="flex justify-between items-end mt-1">
              <span className={`text-3xl font-black ${monthlyReport.net_profit >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                ₹{monthlyReport.net_profit.toLocaleString('en-IN')}
              </span>
              <span className="text-xs font-semibold text-slate-500">
                {monthlyReport.month} / {monthlyReport.year}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="royal-card p-4 shadow-sm">
              <span className="text-[11px] font-bold text-slate-500 block">{language === 'kn' ? 'ಒಟ್ಟು ವಸೂಲಿ' : 'Total Collected'}</span>
              <span className="text-xl font-black text-emerald-700 mt-1 block">
                ₹{monthlyReport.total_collected}
              </span>
            </div>
            <div className="royal-card p-4 shadow-sm">
              <span className="text-[11px] font-bold text-slate-500 block">{language === 'kn' ? 'ಒಟ್ಟು ಖರ್ಚು' : 'Total Expenses'}</span>
              <span className="text-xl font-black text-rose-600 mt-1 block">
                ₹{monthlyReport.total_expenses}
              </span>
            </div>
            <div className="royal-card p-4 shadow-sm">
              <span className="text-[11px] font-bold text-slate-500 block">{language === 'kn' ? 'ಒಟ್ಟು ಆರ್ಡರ್‌ಗಳು' : 'Total Orders'}</span>
              <span className="text-xl font-black text-[#29213D] mt-1 block">
                {monthlyReport.total_orders} (₹{monthlyReport.total_revenue})
              </span>
            </div>
            <div className="royal-card p-4 shadow-sm">
              <span className="text-[11px] font-bold text-slate-500 block">{t.totalOutstanding}</span>
              <span className="text-xl font-black text-amber-600 mt-1 block">
                ₹{monthlyReport.outstanding_balance}
              </span>
            </div>
          </div>

        </div>
      ) : (
        <div className="royal-card p-8 text-center text-slate-400">
          No report data available for the chosen date.
        </div>
      )}

    </div>
  );
};
