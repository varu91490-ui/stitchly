import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { reportService } from '../services/reports';
import { orderService } from '../services/orders';
import { paymentService } from '../services/payments';
import { authService } from '../services/auth';
import { DashboardSummary, Order, Payment } from '../types';
import { useTranslation } from '../i18n/LanguageContext';
import {
  IndianRupee,
  Clock,
  Package,
  Plus,
  ArrowRight,
  TrendingUp,
  Receipt,
  UserPlus,
  Sparkles,
  ChevronRight,
  Activity,
  Layers,
  Calendar,
  CheckCircle2
} from 'lucide-react';

export const DashboardPage: React.FC = () => {
  const { t, language } = useTranslation();
  const currentUser = authService.getCurrentUser();

  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [recentOrders, setRecentOrders] = useState<Order[]>([]);
  const [recentPayments, setRecentPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const [sumData, orders, payments] = await Promise.all([
        reportService.getDashboard(),
        orderService.list({}),
        paymentService.list({}),
      ]);
      setSummary(sumData);
      setRecentOrders(orders.slice(0, 5));
      setRecentPayments(payments.slice(0, 5));
    } catch (err) {
      console.error('Error loading dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();

    const handleUpdate = () => loadDashboardData();
    window.addEventListener('order_updated', handleUpdate);
    return () => window.removeEventListener('order_updated', handleUpdate);
  }, []);

  const getStatusBadge = (status: string) => {
    const s = status.toUpperCase();
    if (s === 'READY') {
      return { label: t.statusReady, bg: 'bg-emerald-100 text-emerald-800 border-emerald-300' };
    }
    if (s === 'DELIVERED') {
      return { label: t.statusDelivered, bg: 'bg-purple-100 text-purple-800 border-purple-300' };
    }
    if (s === 'CUTTING' || s === 'STITCHING' || s === 'FINISHING' || s === 'IN_PROGRESS') {
      return { label: t.statusStitching, bg: 'bg-amber-100 text-amber-900 border-amber-300' };
    }
    if (s === 'MEASURED') {
      return { label: t.statusMeasured, bg: 'bg-blue-100 text-blue-800 border-blue-300' };
    }
    return { label: t.statusNew, bg: 'bg-slate-100 text-slate-800 border-slate-300' };
  };

  return (
    <div className="space-y-5 animate-fadeIn">
      
      {/* Royal Lavender Hero Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#29213D] via-[#3B2C5C] to-[#7653C9] rounded-3xl p-5 sm:p-7 text-white shadow-royal-lg border border-[#DDD0FF]/30">
        <div className="absolute -right-10 -bottom-10 w-44 h-44 bg-[#A78BFA]/20 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute right-28 -top-10 w-36 h-36 bg-[#DDD0FF]/15 rounded-full blur-xl pointer-events-none" />

        <div className="relative z-10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/10 text-[#DDD0FF] text-xs font-bold mb-2 border border-white/20 backdrop-blur-sm">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>{currentUser?.shop_name || t.appName}</span>
              {currentUser?.is_demo && (
                <span className="bg-amber-400 text-[#29213D] text-[10px] px-1.5 py-0.2 rounded-full font-black uppercase ml-1">
                  Demo
                </span>
              )}
            </div>
            <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white">
              {t.appTagline}
            </h1>
            <p className="text-xs sm:text-sm text-[#DDD0FF]/90 font-medium mt-1">
              {language === 'kn'
                ? 'ಕನ್ನಡ ಧ್ವನಿ ಮೂಲಕ ಸುಲಭ ನಿರ್ವಹಣೆ • ನಿಖರ ಲೆಕ್ಕಪತ್ರ'
                : language === 'hi'
                ? 'स्मार्ट वॉयस एंट्री और सटीक बुटीक वित्तीय प्रबंधन'
                : 'Intelligent Multilingual Tailoring & Boutique Management'}
            </p>
          </div>

          <div className="flex space-x-2.5 w-full sm:w-auto">
            <Link
              to="/orders/new"
              className="flex-1 sm:flex-none px-4 py-2.5 bg-gradient-to-r from-[#A78BFA] to-[#7653C9] hover:from-[#7653C9] hover:to-[#603FA8] text-white rounded-2xl font-black text-xs sm:text-sm shadow-royal flex items-center justify-center space-x-1.5 transition-all active:scale-95 border border-white/20"
            >
              <Plus className="w-4 h-4" />
              <span>{t.navNewOrder}</span>
            </Link>
            <Link
              to="/customers"
              className="flex-1 sm:flex-none px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-2xl font-bold text-xs sm:text-sm border border-white/20 backdrop-blur-sm shadow flex items-center justify-center space-x-1.5 transition-all active:scale-95"
            >
              <UserPlus className="w-4 h-4" />
              <span>{t.navCustomers}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 4 Core Financial & Operational Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        
        {/* Today's Cash Received */}
        <div className="royal-card p-4 sm:p-5 shadow-royal hover:shadow-royal-lg transition-all flex flex-col justify-between border-emerald-200 bg-gradient-to-br from-emerald-50/70 via-white to-white">
          <div className="flex items-center justify-between text-emerald-600 mb-2">
            <span className="text-[10px] sm:text-[11px] font-black uppercase tracking-wider text-emerald-800 truncate">
              {t.todayReceived}
            </span>
            <div className="p-2 sm:p-2.5 bg-emerald-600 text-white rounded-2xl shadow-sm flex-shrink-0">
              <IndianRupee className="w-4 h-4" />
            </div>
          </div>
          <div>
            <span className="text-xl sm:text-2xl lg:text-3xl font-black text-emerald-800">
              ₹{summary?.today_received ? summary.today_received.toLocaleString('en-IN') : '0'}
            </span>
            <p className="text-[10px] sm:text-[11px] font-semibold text-emerald-600/90 mt-1 truncate">
              {language === 'kn' ? 'ಇಂದು ಸಂಗ್ರಹಿಸಿದ ನಗದು' : language === 'hi' ? 'आज प्राप्त राशि' : 'Cash collected today'}
            </p>
          </div>
        </div>

        {/* Total Outstanding */}
        <div className="royal-card p-4 sm:p-5 shadow-royal hover:shadow-royal-lg transition-all flex flex-col justify-between border-rose-200 bg-gradient-to-br from-rose-50/70 via-white to-white">
          <div className="flex items-center justify-between text-rose-600 mb-2">
            <span className="text-[10px] sm:text-[11px] font-black uppercase tracking-wider text-rose-800 truncate">
              {t.totalOutstanding}
            </span>
            <div className="p-2 sm:p-2.5 bg-rose-500 text-white rounded-2xl shadow-sm flex-shrink-0">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div>
            <span className="text-xl sm:text-2xl lg:text-3xl font-black text-rose-600">
              ₹{summary?.total_outstanding ? summary.total_outstanding.toLocaleString('en-IN') : '0'}
            </span>
            <p className="text-[10px] sm:text-[11px] font-semibold text-rose-500/90 mt-1 truncate">
              {language === 'kn' ? 'ಗ್ರಾಹಕರ ಒಟ್ಟು ಬಾಕಿ' : language === 'hi' ? 'कुल ग्राहक बकाया' : 'Total receivables due'}
            </p>
          </div>
        </div>

        {/* Active In-Production */}
        <div className="royal-card p-4 sm:p-5 shadow-royal hover:shadow-royal-lg transition-all flex flex-col justify-between border-[#DDD0FF] bg-gradient-to-br from-[#F7F4FF] via-white to-white">
          <div className="flex items-center justify-between text-[#7653C9] mb-2">
            <span className="text-[10px] sm:text-[11px] font-black uppercase tracking-wider text-[#29213D] truncate">
              {t.activeOrders}
            </span>
            <div className="p-2 sm:p-2.5 bg-[#7653C9] text-white rounded-2xl shadow-sm flex-shrink-0">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div>
            <span className="text-xl sm:text-2xl lg:text-3xl font-black text-[#29213D]">
              {(summary?.orders_in_progress ?? 0) + (summary?.new_orders_today ?? 0)}
            </span>
            <p className="text-[10px] sm:text-[11px] font-semibold text-[#7653C9] mt-1 truncate">
              {language === 'kn' ? 'ಹೊಲಿಗೆ ಪ್ರಕ್ರಿಯೆಯಲ್ಲಿದೆ' : language === 'hi' ? 'सिलाई व कटिंग जारी' : 'In cutting & stitching'}
            </p>
          </div>
        </div>

        {/* Ready for Delivery */}
        <div className="royal-card p-4 sm:p-5 shadow-royal hover:shadow-royal-lg transition-all flex flex-col justify-between border-amber-200 bg-gradient-to-br from-amber-50/70 via-white to-white">
          <div className="flex items-center justify-between text-amber-600 mb-2">
            <span className="text-[10px] sm:text-[11px] font-black uppercase tracking-wider text-amber-900 truncate">
              {t.readyForDelivery}
            </span>
            <div className="p-2 sm:p-2.5 bg-amber-500 text-white rounded-2xl shadow-sm flex-shrink-0">
              <Package className="w-4 h-4" />
            </div>
          </div>
          <div>
            <span className="text-xl sm:text-2xl lg:text-3xl font-black text-amber-900">
              {summary?.orders_ready ?? 0}
            </span>
            <p className="text-[10px] sm:text-[11px] font-semibold text-amber-700/90 mt-1 truncate">
              {language === 'kn' ? 'ವಿತರಣೆಗೆ ಸಿದ್ಧವಿದೆ' : language === 'hi' ? 'डिलीवरी के लिए तैयार' : 'Ready for client pickup'}
            </p>
          </div>
        </div>

      </div>

      {/* Net Cash Flow & Quick Action Bar */}
      <div className="royal-card p-4 sm:p-5 shadow-royal flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center space-x-3.5 w-full sm:w-auto">
          <div className="w-11 h-11 sm:w-12 sm:h-12 bg-gradient-to-tr from-[#7653C9] to-[#A78BFA] rounded-2xl flex items-center justify-center text-white shadow-royal flex-shrink-0">
            <Receipt className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold text-slate-500">{t.todayExpenses}:</span>
              <span className="text-sm font-black text-[#29213D]">
                ₹{summary?.today_expenses ? summary.today_expenses.toLocaleString('en-IN') : '0'}
              </span>
            </div>
            <p className="text-xs text-slate-600 font-medium mt-0.5 truncate">
              {t.todayNetCash}:{' '}
              <span className={`font-black text-sm ${(summary?.today_net_cash ?? 0) >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                ₹{summary?.today_net_cash ? summary.today_net_cash.toLocaleString('en-IN') : '0'}
              </span>
            </p>
          </div>
        </div>

        <div className="flex space-x-2 w-full sm:w-auto justify-end">
          <Link
            to="/expenses"
            className="flex-1 sm:flex-none px-4 py-2 bg-[#F7F4FF] hover:bg-[#DDD0FF]/50 text-[#7653C9] rounded-xl text-xs font-extrabold border border-[#DDD0FF] transition-colors text-center"
          >
            {t.addExpense}
          </Link>
          <Link
            to="/deliveries"
            className="flex-1 sm:flex-none px-4 py-2 bg-[#7653C9]/10 hover:bg-[#7653C9]/20 text-[#7653C9] rounded-xl text-xs font-extrabold border border-[#7653C9]/30 transition-colors text-center"
          >
            {t.navDeliveries}
          </Link>
          <Link
            to="/reports"
            className="flex-1 sm:flex-none px-4 py-2 bg-[#7653C9] hover:bg-[#603FA8] text-white rounded-xl text-xs font-extrabold shadow-sm transition-colors text-center"
          >
            {t.navReports}
          </Link>
        </div>
      </div>

      {/* Visual Analytics / Funnel & Production Tracker */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        
        {/* Production Funnel Overview */}
        <div className="royal-card p-5 shadow-royal lg:col-span-1 space-y-3">
          <div className="flex items-center justify-between border-b border-[#DDD0FF]/50 pb-2.5">
            <h3 className="font-black text-sm text-[#29213D] flex items-center space-x-1.5">
              <Layers className="w-4 h-4 text-[#7653C9]" />
              <span>{t.ordersChartTitle}</span>
            </h3>
            <span className="text-[11px] font-bold text-[#7653C9] bg-[#DDD0FF]/40 px-2 py-0.5 rounded-full">
              Live
            </span>
          </div>

          <div className="space-y-2.5 pt-1">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-slate-600 flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                <span>{t.statusOrderReceived} / {t.statusNew}</span>
              </span>
              <span className="font-black text-[#29213D]">{summary?.new_orders_today ?? 0}</span>
            </div>
            <div className="w-full bg-[#F7F4FF] rounded-full h-2">
              <div className="bg-blue-500 h-2 rounded-full" style={{ width: '40%' }} />
            </div>

            <div className="flex items-center justify-between text-xs font-semibold pt-1">
              <span className="text-slate-600 flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                <span>{t.statusStitching} ({t.activeOrders})</span>
              </span>
              <span className="font-black text-[#29213D]">{summary?.orders_in_progress ?? 0}</span>
            </div>
            <div className="w-full bg-[#F7F4FF] rounded-full h-2">
              <div className="bg-amber-500 h-2 rounded-full" style={{ width: '65%' }} />
            </div>

            <div className="flex items-center justify-between text-xs font-semibold pt-1">
              <span className="text-slate-600 flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span>{t.statusReady}</span>
              </span>
              <span className="font-black text-[#29213D]">{summary?.orders_ready ?? 0}</span>
            </div>
            <div className="w-full bg-[#F7F4FF] rounded-full h-2">
              <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '80%' }} />
            </div>
          </div>

          <div className="mt-4 p-3 rounded-2xl bg-[#F7F4FF] border border-[#DDD0FF]/60 text-[11px] text-[#29213D] font-medium">
            💡 {language === 'kn' ? 'ತ್ವರಿತ ಸಲಹೆ: ವಿತರಣೆಗೆ ಸಿದ್ಧವಿರುವ ಗ್ರಾಹಕರಿಗೆ ವಾಟ್ಸಾಪ್ ಸಂದೇಶ ಕಳುಹಿಸಿ.' : language === 'hi' ? 'सुझाव: तैयार कपड़ों के लिए ग्राहकों को तुरंत व्हाट्सएप सूचना भेजें।' : 'Pro Tip: Notify clients instantly via WhatsApp as soon as garments reach Ready stage.'}
          </div>
        </div>

        {/* Visual Revenue & Expenses Bar Trend (Pure SVG) */}
        <div className="royal-card p-5 shadow-royal lg:col-span-2 space-y-3">
          <div className="flex items-center justify-between border-b border-[#DDD0FF]/50 pb-2.5">
            <h3 className="font-black text-sm text-[#29213D] flex items-center space-x-1.5">
              <Activity className="w-4 h-4 text-[#7653C9]" />
              <span>{t.revenueChartTitle}</span>
            </h3>
            <div className="flex items-center space-x-3 text-xs font-bold">
              <span className="flex items-center space-x-1 text-emerald-700">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span>{language === 'kn' ? 'ಆದಾಯ' : language === 'hi' ? 'आय' : 'Revenue'}</span>
              </span>
              <span className="flex items-center space-x-1 text-rose-700">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                <span>{language === 'kn' ? 'ಖರ್ಚು' : language === 'hi' ? 'व्यय' : 'Expenses'}</span>
              </span>
            </div>
          </div>

          {/* SVG Visual Graph */}
          <div className="w-full h-44 flex items-end justify-between px-2 pt-4">
            {/* SVG Bars for 6 simulated/recent boutique weeks */}
            {[
              { label: 'W1', rev: 4200, exp: 950 },
              { label: 'W2', rev: 6800, exp: 1200 },
              { label: 'W3', rev: 5900, exp: 1400 },
              { label: 'W4', rev: 8400, exp: 1800 },
              { label: 'W5', rev: 7200, exp: 1100 },
              { label: 'W6', rev: 9500, exp: 1650 },
            ].map((col, idx) => {
              const maxVal = 10000;
              const revHeight = Math.round((col.rev / maxVal) * 120);
              const expHeight = Math.round((col.exp / maxVal) * 120);
              return (
                <div key={idx} className="flex flex-col items-center flex-1 space-y-1">
                  <div className="flex items-end space-x-1">
                    <div
                      style={{ height: `${revHeight}px` }}
                      className="w-4 sm:w-6 bg-gradient-to-t from-emerald-600 to-emerald-400 rounded-t-md transition-all hover:opacity-80"
                      title={`Revenue: ₹${col.rev}`}
                    />
                    <div
                      style={{ height: `${expHeight}px` }}
                      className="w-4 sm:w-6 bg-gradient-to-t from-rose-500 to-rose-300 rounded-t-md transition-all hover:opacity-80"
                      title={`Expense: ₹${col.exp}`}
                    />
                  </div>
                  <span className="text-[11px] font-bold text-slate-500">{col.label}</span>
                </div>
              );
            })}
          </div>
          <div className="flex justify-between items-center text-[11px] text-slate-400 pt-1 border-t border-[#DDD0FF]/30">
            <span>{language === 'kn' ? 'ಕಳೆದ 6 ವಾರಗಳ ವಹಿವಾಟು' : language === 'hi' ? 'पिछले 6 सप्ताह का रुझान' : 'Last 6 weeks boutique cashflow trajectory'}</span>
            <span className="font-bold text-[#7653C9]">{language === 'kn' ? 'ಸ್ಥಿರ ಬೆಳವಣಿಗೆ (+24%)' : language === 'hi' ? 'सकारात्मक वृद्धि' : 'Healthy margin (+24%)'}</span>
          </div>
        </div>

      </div>

      {/* Recent Orders Section */}
      <div className="royal-card p-5 shadow-royal space-y-3.5">
        <div className="flex items-center justify-between border-b border-[#DDD0FF]/50 pb-3">
          <h3 className="font-black text-base text-[#29213D] flex items-center space-x-2">
            <Package className="w-5 h-5 text-[#7653C9]" />
            <span>{t.recentOrdersTitle}</span>
          </h3>
          <Link to="/orders" className="text-xs font-bold text-[#7653C9] hover:underline flex items-center">
            <span>{t.viewAll}</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1" />
          </Link>
        </div>

        {recentOrders.length === 0 ? (
          <p className="text-sm text-slate-400 py-6 text-center font-medium">
            {language === 'kn' ? 'ಯಾವುದೇ ಆರ್ಡರ್‌ಗಳು ಇಲ್ಲ' : language === 'hi' ? 'कोई हालिया ऑर्डर नहीं' : 'No orders recorded yet'}
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {recentOrders.map((order) => {
              const badge = getStatusBadge(order.status);
              return (
                <Link
                  key={order.id}
                  to={`/orders/${order.id}`}
                  className="block p-3.5 rounded-2xl bg-[#F7F4FF]/70 hover:bg-[#DDD0FF]/40 border border-[#DDD0FF]/60 hover:border-[#7653C9]/40 transition-all shadow-sm"
                >
                  <div className="flex justify-between items-start">
                    <div className="min-w-0 pr-2">
                      <p className="font-black text-sm text-[#29213D] truncate">
                        {order.customer_name || t.customerName}
                      </p>
                      <p className="text-xs text-slate-500 font-medium mt-0.5 truncate">
                        {order.items.map((it) => `${it.garment_name} (${it.quantity})`).join(', ') || t.garments}
                      </p>
                    </div>
                    <span className={`text-[10px] sm:text-[11px] font-bold px-2 py-0.5 rounded-full border flex-shrink-0 ${badge.bg}`}>
                      {badge.label}
                    </span>
                  </div>

                  <div className="flex justify-between items-center mt-2.5 pt-2 border-t border-[#DDD0FF]/40 text-xs">
                    <span className="font-semibold text-slate-600">
                      {t.totalAmount}: <strong className="text-[#29213D]">₹{order.total_amount}</strong> | {t.balanceDue}:{' '}
                      <span className={order.remaining_balance > 0 ? 'text-rose-600 font-black' : 'text-emerald-600 font-black'}>
                        ₹{order.remaining_balance}
                      </span>
                    </span>
                    <span className="text-slate-500 font-medium text-[11px]">
                      {order.expected_delivery_date
                        ? `${new Date(order.expected_delivery_date).toLocaleDateString(language === 'kn' ? 'kn-IN' : language === 'hi' ? 'hi-IN' : 'en-IN')}`
                        : ''}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>

    </div>
  );
};
