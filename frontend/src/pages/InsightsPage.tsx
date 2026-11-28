import React, { useState, useEffect } from 'react';
import { insightsService } from '../services/insights';
import { SmartInsights } from '../types';
import { useTranslation } from '../i18n/LanguageContext';
import {
  TrendingUp,
  Activity,
  Layers,
  Sparkles,
  PieChart,
  Target,
  ShieldCheck,
  Zap,
  Users,
  IndianRupee,
  CheckCircle2
} from 'lucide-react';

export const InsightsPage: React.FC = () => {
  const { t, language } = useTranslation();
  const [insights, setInsights] = useState<SmartInsights | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    insightsService.getInsights()
      .then(setInsights)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="py-12 text-center text-slate-400 font-bold">{t.loading}</div>;
  }

  if (!insights) {
    return <div className="py-12 text-center text-slate-400 font-bold">Failed to load business insights.</div>;
  }

  const hist = insights.historical_metrics;
  const pred = insights.predictive_forecasts;

  return (
    <div className="space-y-5 animate-fadeIn">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-[#29213D] flex items-center space-x-2">
            <Activity className="w-6 h-6 text-[#7653C9]" />
            <span>{t.insightsTitle}</span>
          </h2>
          <p className="text-xs text-slate-500 font-semibold">
            {insights.shop_name} • {t.appTagline}
          </p>
        </div>

        {/* Audit tag */}
        <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Real Database Intelligence</span>
        </div>
      </div>

      {/* SECTION 1: VERIFIED HISTORICAL RECORDS */}
      <div className="space-y-3">
        <div className="flex items-center space-x-2 border-b border-[#DDD0FF]/60 pb-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          <h3 className="font-black text-sm sm:text-base text-[#29213D]">
            {t.historicalActuals}
          </h3>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="royal-card p-4 shadow-sm border-[#DDD0FF]">
            <span className="text-[11px] font-bold text-slate-400 block uppercase">Booked Revenue</span>
            <span className="text-xl sm:text-2xl font-black text-[#29213D] mt-1 block">
              ₹{hist.total_revenue_booked.toLocaleString('en-IN')}
            </span>
            <p className="text-[10px] text-slate-500 font-medium mt-0.5">{hist.total_orders_lifetime} lifetime orders</p>
          </div>

          <div className="royal-card p-4 shadow-sm border-emerald-200 bg-gradient-to-br from-emerald-50/50 to-white">
            <span className="text-[11px] font-bold text-emerald-700 block uppercase">Cash Collected</span>
            <span className="text-xl sm:text-2xl font-black text-emerald-800 mt-1 block">
              ₹{hist.actual_cash_collected.toLocaleString('en-IN')}
            </span>
            <p className="text-[10px] text-emerald-600 font-medium mt-0.5">Verified receipts</p>
          </div>

          <div className="royal-card p-4 shadow-sm border-purple-200 bg-gradient-to-br from-purple-50/50 to-white">
            <span className="text-[11px] font-bold text-purple-700 block uppercase">Net Profit</span>
            <span className="text-xl sm:text-2xl font-black text-purple-800 mt-1 block">
              ₹{hist.net_historical_profit.toLocaleString('en-IN')}
            </span>
            <p className="text-[10px] text-purple-600 font-medium mt-0.5">After ₹{hist.actual_expenses} expenses</p>
          </div>

          <div className="royal-card p-4 shadow-sm border-amber-200 bg-gradient-to-br from-amber-50/50 to-white">
            <span className="text-[11px] font-bold text-amber-800 block uppercase">{t.clientRetention}</span>
            <span className="text-xl sm:text-2xl font-black text-amber-900 mt-1 block">
              {hist.customer_retention_rate_pct}%
            </span>
            <p className="text-[10px] text-amber-700 font-medium mt-0.5">Repeat client visits</p>
          </div>
        </div>

        {/* Top Profitable Garments breakdown */}
        <div className="royal-card p-5 shadow-royal space-y-3">
          <h4 className="text-xs font-black text-[#29213D] uppercase tracking-wider flex items-center space-x-1.5">
            <PieChart className="w-4 h-4 text-[#7653C9]" />
            <span>Top Performing Garments by Gross Earnings</span>
          </h4>

          <div className="space-y-2 pt-1">
            {hist.top_profitable_garments.map((g, idx) => (
              <div key={idx} className="flex justify-between items-center text-xs p-2.5 rounded-xl bg-[#F7F4FF] border border-[#DDD0FF]/60">
                <div className="flex items-center space-x-2">
                  <span className="w-5 h-5 rounded-full bg-[#7653C9] text-white flex items-center justify-center font-bold text-[10px]">
                    {idx + 1}
                  </span>
                  <span className="font-extrabold text-[#29213D]">{g.name}</span>
                  <span className="text-slate-400">({g.count} pieces sewn)</span>
                </div>
                <span className="font-black text-emerald-700">₹{g.revenue.toLocaleString('en-IN')}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SECTION 2: ALGORITHMIC PREDICTIVE FORECASTS */}
      <div className="space-y-3 pt-4">
        <div className="flex items-center space-x-2 border-b border-[#DDD0FF]/60 pb-2">
          <Zap className="w-5 h-5 text-amber-500" />
          <h3 className="font-black text-sm sm:text-base text-[#29213D]">
            {t.predictiveProjections}
          </h3>
          <span className="bg-amber-100 text-amber-900 text-[10px] font-black px-2 py-0.5 rounded-full uppercase">
            AI Forecast
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          
          {/* Capacity Utilization Dial */}
          <div className="royal-card p-5 shadow-royal space-y-3 flex flex-col justify-between">
            <div>
              <span className="text-[11px] font-bold text-slate-400 block uppercase">
                {t.capacityUtilization}
              </span>
              <div className="flex items-baseline space-x-1 mt-1">
                <span className="text-3xl font-black text-[#7653C9]">
                  {pred.capacity_utilization_pct}%
                </span>
                <span className="text-xs text-slate-400 font-semibold">of 40 pieces limit</span>
              </div>
            </div>

            <div className="w-full bg-[#F7F4FF] rounded-full h-3 border border-[#DDD0FF]">
              <div
                className="bg-gradient-to-r from-[#A78BFA] to-[#7653C9] h-3 rounded-full transition-all"
                style={{ width: `${pred.capacity_utilization_pct}%` }}
              />
            </div>

            <p className="text-[11px] text-slate-500 font-medium">
              Currently {pred.active_garments_in_queue} garments in production queue across {pred.active_orders_in_production} active client orders.
            </p>
          </div>

          {/* Pending Pipeline Realization */}
          <div className="royal-card p-5 shadow-royal space-y-3 flex flex-col justify-between">
            <div>
              <span className="text-[11px] font-bold text-slate-400 block uppercase">
                Pipeline Receivables (Uncollected)
              </span>
              <span className="text-3xl font-black text-amber-600 mt-1 block">
                ₹{pred.pipeline_receivable_forecast.toLocaleString('en-IN')}
              </span>
            </div>

            <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-900 font-medium">
              Realizable upon handover of finished orders at trial and delivery.
            </div>

            <p className="text-[10px] text-slate-400">Confidence: {pred.confidence_level}</p>
          </div>

          {/* 30-Day Forward Revenue Yield */}
          <div className="royal-card p-5 shadow-royal space-y-3 flex flex-col justify-between bg-gradient-to-br from-[#F7F4FF] via-white to-[#DDD0FF]/40 border-[#DDD0FF]">
            <div>
              <span className="text-[11px] font-bold text-[#7653C9] block uppercase">
                {t.nextMonthRevenue}
              </span>
              <span className="text-3xl font-black text-[#29213D] mt-1 block">
                ₹{pred.projected_next_month_revenue.toLocaleString('en-IN')}
              </span>
            </div>

            <p className="text-[11px] text-slate-600 font-medium">
              Linear forecast factoring pending orders, upcoming wedding cycle, and customer run-rate.
            </p>

            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
              Optimal seasonal momentum
            </span>
          </div>

        </div>

        {/* AI Tailoring Studio Recommendation */}
        <div className="p-4 rounded-3xl bg-gradient-to-r from-[#29213D] to-[#3B2C5C] text-white shadow-royal flex items-start space-x-3">
          <div className="p-2 bg-white/20 rounded-xl text-amber-300 flex-shrink-0 mt-0.5">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-extrabold text-sm text-white">Smart Studio Advisory</h4>
            <p className="text-xs text-[#DDD0FF] mt-0.5 leading-relaxed font-medium">
              {pred.recommended_focus}
            </p>
          </div>
        </div>

      </div>

    </div>
  );
};
