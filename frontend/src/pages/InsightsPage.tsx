import React, { useState, useEffect } from 'react';
import { insightsService } from '../services/insights';
import { SmartInsights } from '../types';
import { useTranslation } from '../i18n/LanguageContext';
import {
  TrendingUp,
  Sparkles,
  Calendar,
  IndianRupee,
  ShoppingBag,
  Users,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Layers,
  Palette,
  ShieldAlert,
  ArrowRight
} from 'lucide-react';

export const InsightsPage: React.FC = () => {
  const { t, language } = useTranslation();

  const [data, setData] = useState<SmartInsights | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedPeriod, setSelectedPeriod] = useState<string>('all');

  const fetchInsights = async () => {
    try {
      setLoading(true);
      const res = await insightsService.getInsights(selectedPeriod);
      setData(res);
    } catch (err) {
      console.error('Failed to load insights:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInsights();
  }, [selectedPeriod]);

  const periods = [
    { key: 'today', label: 'Today' },
    { key: 'this_week', label: 'This Week' },
    { key: 'this_month', label: 'This Month' },
    { key: 'this_year', label: 'This Year' },
    { key: 'all', label: 'All Time' },
  ];

  if (loading && !data) {
    return <div className="py-20 text-center text-[#788394] font-bold text-sm">{t.loading}</div>;
  }

  const h = data?.historical_metrics;
  const p = data?.predictive_forecasts;

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Top Banner & Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-[#17243A] flex items-center space-x-2">
            <TrendingUp className="w-6 h-6 text-[#C6A66B]" />
            <span>{t.insightsTitle}</span>
          </h2>
          <p className="text-xs text-[#788394] font-medium mt-0.5">
            {language === 'kn'
              ? 'ನಿಖರ ಲೆಕ್ಕಪತ್ರಗಳು, ಹಣಕಾಸು ಒಳನೋಟಗಳು ಹಾಗೂ ಆರ್ಡರ್ ವಿಶ್ಲೇಷಣೆ'
              : 'Verifiable database accounting ledger & production pipeline analytics'}
          </p>
        </div>

        {/* Period Filter Selector */}
        <div className="flex space-x-1 p-1 bg-white rounded-xl border border-[#E5E7EB] shadow-xs self-start sm:self-auto">
          {periods.map((per) => (
            <button
              key={per.key}
              type="button"
              onClick={() => setSelectedPeriod(per.key)}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                selectedPeriod === per.key
                  ? 'bg-[#17243A] text-[#E8D9B8] shadow-xs'
                  : 'text-[#788394] hover:text-[#17243A] hover:bg-slate-100'
              }`}
            >
              {per.label}
            </button>
          ))}
        </div>
      </div>

      {/* SECTION 1: VERIFIABLE FINANCIAL STATS */}
      <div className="space-y-3">
        <div className="flex items-center space-x-2">
          <span className="text-xs font-black uppercase tracking-wider text-[#17243A]">
            Verified Financial Accounting Ledger
          </span>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
            Real Database Ledger
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          
          {/* Card 1: Total Booked Order Value */}
          <div className="studio-card p-4 border-l-4 border-l-[#17243A]">
            <span className="text-[10px] font-bold text-[#788394] uppercase tracking-wider block">
              Total Booked Value
            </span>
            <span className="text-xl font-black text-[#17243A] mt-1 block">
              ₹{(h?.total_order_value || 0).toLocaleString('en-IN')}
            </span>
            <span className="text-[10px] text-[#788394] block mt-1">
              From {h?.total_orders || 0} total orders
            </span>
          </div>

          {/* Card 2: Actual Cash Collected */}
          <div className="studio-card p-4 border-l-4 border-l-emerald-600 bg-emerald-50/20">
            <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider block">
              Actual Cash Collected
            </span>
            <span className="text-xl font-black text-emerald-800 mt-1 block">
              ₹{(h?.actual_cash_collected || 0).toLocaleString('en-IN')}
            </span>
            <span className="text-[10px] text-emerald-700 block mt-1">
              Advances & final settlements
            </span>
          </div>

          {/* Card 3: Pending Receivables */}
          <div className="studio-card p-4 border-l-4 border-l-amber-500 bg-amber-50/20">
            <span className="text-[10px] font-bold text-amber-900 uppercase tracking-wider block">
              Pending Receivables
            </span>
            <span className="text-xl font-black text-amber-900 mt-1 block">
              ₹{(h?.outstanding_payments || 0).toLocaleString('en-IN')}
            </span>
            <span className="text-[10px] text-amber-700 block mt-1">
              Balance due upon delivery
            </span>
          </div>

          {/* Card 4: Operating Expenses */}
          <div className="studio-card p-4 border-l-4 border-l-rose-500">
            <span className="text-[10px] font-bold text-[#788394] uppercase tracking-wider block">
              Total Expenses
            </span>
            <span className="text-xl font-black text-rose-600 mt-1 block">
              ₹{(h?.total_expenses || 0).toLocaleString('en-IN')}
            </span>
            <span className="text-[10px] text-[#788394] block mt-1">
              Threads, materials, rent, utility
            </span>
          </div>

          {/* Card 5: Realized Net Cash Profit */}
          <div className="studio-card p-4 border-l-4 border-l-[#C6A66B] bg-[#FAF5EA]/30">
            <span className="text-[10px] font-bold text-[#17243A] uppercase tracking-wider block">
              Realized Cash Profit
            </span>
            <span className={`text-xl font-black mt-1 block ${(h?.estimated_profit || 0) >= 0 ? 'text-[#17243A]' : 'text-rose-600'}`}>
              ₹{(h?.estimated_profit || 0).toLocaleString('en-IN')}
            </span>
            <span className="text-[10px] text-[#C6A66B] font-bold block mt-1">
              Cash in hand after expenses
            </span>
          </div>

        </div>
      </div>

      {/* SECTION 2: PRODUCTION STATUS & OPERATIONAL VELOCITY */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Production Stage Breakdown (7 Cols) */}
        <div className="lg:col-span-7 studio-card p-5 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-[#E5E7EB]">
            <h3 className="font-extrabold text-xs text-[#17243A] uppercase tracking-wider flex items-center space-x-1.5">
              <ShoppingBag className="w-4 h-4 text-[#C6A66B]" />
              <span>Production Pipeline Stages</span>
            </h3>
            <span className="text-[10px] font-bold text-[#788394]">
              {h?.pending_orders || 0} active in shop
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {[
              { stage: 'MEASURED', label: t.statusMeasured, count: h?.order_status_distribution?.['MEASURED'] || 0 },
              { stage: 'CUTTING', label: t.statusCutting, count: h?.order_status_distribution?.['CUTTING'] || 0 },
              { stage: 'STITCHING', label: t.statusStitching, count: h?.order_status_distribution?.['STITCHING'] || 0 },
              { stage: 'READY', label: t.statusReady, count: h?.order_status_distribution?.['READY'] || 0 },
            ].map((st) => (
              <div key={st.stage} className="p-3 bg-[#F5F4F0] rounded-xl border border-[#E5E7EB] text-center">
                <span className="text-[10px] font-bold text-[#788394] block uppercase">
                  {st.label}
                </span>
                <span className="text-lg font-black text-[#17243A] mt-1 block">
                  {st.count}
                </span>
              </div>
            ))}
          </div>

          {/* Delivery Watch */}
          <div className="pt-2 grid grid-cols-2 gap-3">
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold text-amber-900 block">Deliveries This Week</span>
                <span className="text-base font-black text-amber-900">{h?.upcoming_deliveries || 0} Orders</span>
              </div>
              <Clock className="w-5 h-5 text-amber-700" />
            </div>

            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold text-rose-900 block">Overdue Deadlines</span>
                <span className="text-base font-black text-rose-900">{h?.overdue_orders || 0} Delayed</span>
              </div>
              <AlertTriangle className="w-5 h-5 text-rose-600" />
            </div>
          </div>
        </div>

        {/* Customer Retention & Ticket Size (5 Cols) */}
        <div className="lg:col-span-5 studio-card p-5 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-[#E5E7EB]">
            <h3 className="font-extrabold text-xs text-[#17243A] uppercase tracking-wider flex items-center space-x-1.5">
              <Users className="w-4 h-4 text-[#C6A66B]" />
              <span>Customer Loyalty & Average Ticket</span>
            </h3>
          </div>

          <div className="space-y-3">
            <div className="p-3.5 bg-[#F5F4F0] rounded-xl flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold text-[#788394] uppercase tracking-wider block">
                  Average Ticket Size
                </span>
                <span className="text-lg font-black text-[#17243A] block">
                  ₹{h?.average_ticket_size || 0}
                </span>
              </div>
              <span className="text-xs text-[#788394] font-medium">Per tailoring commission</span>
            </div>

            <div className="p-3.5 bg-[#FAF5EA] rounded-xl border border-[#C6A66B]/30 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold text-[#C6A66B] uppercase tracking-wider block">
                  Repeat Client Retention
                </span>
                <span className="text-lg font-black text-[#17243A] block">
                  {h?.customer_retention_rate_pct || 0}%
                </span>
              </div>
              <span className="text-xs text-[#788394] font-medium">
                {h?.repeat_customers || 0} repeat of {h?.total_customers || 0} clients
              </span>
            </div>
          </div>
        </div>

      </div>

      {/* SECTION 3: POPULAR GARMENTS, DESIGNS & FABRICS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        
        {/* Popular Garments */}
        <div className="studio-card p-5 space-y-3">
          <h3 className="font-black text-xs text-[#17243A] uppercase tracking-wider flex items-center space-x-1.5 pb-2 border-b border-[#E5E7EB]">
            <span>Top Garments by Revenue</span>
          </h3>
          <div className="space-y-2">
            {(h?.top_profitable_garments || []).length === 0 ? (
              <p className="text-xs text-[#788394] py-4 text-center">No garment orders logged yet.</p>
            ) : (
              (h?.top_profitable_garments || []).map((g, i) => (
                <div key={i} className="flex items-center justify-between p-2 rounded-lg bg-[#F5F4F0] text-xs">
                  <span className="font-bold text-[#17243A] truncate max-w-[140px]">{g.name}</span>
                  <span className="font-mono font-bold text-[#C6A66B]">₹{g.revenue} ({g.count}x)</span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Popular Designs */}
        <div className="studio-card p-5 space-y-3">
          <h3 className="font-black text-xs text-[#17243A] uppercase tracking-wider flex items-center space-x-1.5 pb-2 border-b border-[#E5E7EB]">
            <Palette className="w-3.5 h-3.5 text-[#C6A66B]" />
            <span>Popular Studio Designs</span>
          </h3>
          <div className="space-y-2">
            {(h?.popular_designs || []).length === 0 ? (
              <p className="text-xs text-[#788394] py-4 text-center">No design selections recorded.</p>
            ) : (
              (h?.popular_designs || []).map((d, i) => (
                <div key={i} className="flex items-center justify-between p-2 rounded-lg bg-[#F5F4F0] text-xs">
                  <span className="font-bold text-[#17243A] truncate max-w-[150px]">{d.name}</span>
                  <span className="font-bold text-[#17243A] bg-white px-2 py-0.5 rounded shadow-xs">{d.count} orders</span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Popular Fabrics */}
        <div className="studio-card p-5 space-y-3">
          <h3 className="font-black text-xs text-[#17243A] uppercase tracking-wider flex items-center space-x-1.5 pb-2 border-b border-[#E5E7EB]">
            <Layers className="w-3.5 h-3.5 text-[#C6A66B]" />
            <span>Top Chosen Fabrics</span>
          </h3>
          <div className="space-y-2">
            {(h?.popular_fabrics || []).length === 0 ? (
              <p className="text-xs text-[#788394] py-4 text-center">No fabric selections recorded.</p>
            ) : (
              (h?.popular_fabrics || []).map((f, i) => (
                <div key={i} className="flex items-center justify-between p-2 rounded-lg bg-[#F5F4F0] text-xs">
                  <span className="font-bold text-[#17243A] truncate max-w-[150px]">{f.name}</span>
                  <span className="font-bold text-[#17243A] bg-white px-2 py-0.5 rounded shadow-xs">{f.count} orders</span>
                </div>
              ))
            )}
          </div>
        </div>

      </div>

      {/* SECTION 4: ALGORITHMIC PREDICTIVE FORECASTS (CLEARLY SEGREGATED) */}
      <div className="studio-card p-6 bg-gradient-to-r from-[#17243A] to-[#233653] text-white border border-[#C6A66B]/40 space-y-4">
        
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-3 border-b border-slate-700">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-[#C6A66B]" />
            <h3 className="font-extrabold text-sm text-[#E8D9B8] uppercase tracking-wide">
              Algorithmic Capacity & Revenue Projections
            </h3>
          </div>
          <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#C6A66B]/20 text-[#E8D9B8] border border-[#C6A66B]/40">
            {p?.confidence_level}
          </span>
        </div>

        {/* Forecast Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">
              Boutique Capacity Utilization
            </span>
            <span className="text-xl font-black text-white mt-1 block">
              {p?.capacity_utilization_pct}%
            </span>
            <span className="text-[11px] text-slate-400 mt-1 block">
              {p?.active_garments_in_queue} garments in production queue
            </span>
          </div>

          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">
              Pipeline Receivable Forecast
            </span>
            <span className="text-xl font-black text-[#E8D9B8] mt-1 block">
              ₹{(p?.pipeline_receivable_forecast || 0).toLocaleString('en-IN')}
            </span>
            <span className="text-[11px] text-slate-400 mt-1 block">
              Expected cash inflow from active deliveries
            </span>
          </div>

          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">
              Projected Next 30-Day Revenue
            </span>
            <span className="text-xl font-black text-white mt-1 block">
              ₹{(p?.projected_next_month_revenue || 0).toLocaleString('en-IN')}
            </span>
            <span className="text-[11px] text-slate-400 mt-1 block">
              Historical run-rate + active order pipeline
            </span>
          </div>
        </div>

        {/* AI Actionable Recommendation */}
        <div className="p-3 rounded-xl bg-[#17243A] border border-[#C6A66B]/50 flex items-start space-x-3 text-xs">
          <Sparkles className="w-4 h-4 text-[#C6A66B] flex-shrink-0 mt-0.5" />
          <div>
            <strong className="text-[#C6A66B] block">Studio Optimization Recommendation:</strong>
            <span className="text-slate-200">{p?.recommended_focus}</span>
          </div>
        </div>

        {/* Compliance Disclaimer */}
        <div className="flex items-center space-x-2 text-[10px] text-slate-400 pt-1">
          <ShieldAlert className="w-3.5 h-3.5 text-[#C6A66B] flex-shrink-0" />
          <span>{p?.disclaimer}</span>
        </div>

      </div>

    </div>
  );
};
