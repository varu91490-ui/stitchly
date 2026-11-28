import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { reportService } from '../services/reports';
import { orderService } from '../services/orders';
import { authService } from '../services/auth';
import { DashboardSummary, Order } from '../types';
import { useTranslation } from '../i18n/LanguageContext';
import {
  IndianRupee,
  ShoppingBag,
  Plus,
  ArrowRight,
  TrendingUp,
  Receipt,
  UserPlus,
  Sparkles,
  ChevronRight,
  Calendar,
  Truck,
  Palette,
  Layers,
  Ruler,
  Boxes,
  Scissors
} from 'lucide-react';

export const DashboardPage: React.FC = () => {
  const { t, language } = useTranslation();
  const currentUser = authService.getCurrentUser();

  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [recentOrders, setRecentOrders] = useState<Order[]>([]);
  const [upcomingOrders, setUpcomingOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const [sumData, orders, upcoming] = await Promise.all([
        reportService.getDashboard(),
        orderService.list({}),
        orderService.list({ delivery_filter: 'upcoming' }),
      ]);
      setSummary(sumData);
      setRecentOrders(orders.slice(0, 5));
      setUpcomingOrders(upcoming.slice(0, 4));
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
      return { label: t.statusReady, bg: 'bg-emerald-50 text-emerald-800 border-emerald-300' };
    }
    if (s === 'DELIVERED') {
      return { label: t.statusDelivered, bg: 'bg-slate-100 text-slate-700 border-slate-300' };
    }
    if (s === 'STITCHING' || s === 'CUTTING' || s === 'FINISHING' || s === 'IN_PROGRESS') {
      return { label: s, bg: 'bg-amber-50 text-amber-900 border-amber-300' };
    }
    return { label: t.statusNew, bg: 'bg-[#FAF5EA] text-[#C6A66B] border-[#C6A66B]/40' };
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Studio Welcome Banner */}
      <div className="studio-card p-6 sm:p-7 bg-gradient-to-r from-[#17243A] via-[#1E2E48] to-[#233653] text-white border border-[#C6A66B]/30 relative overflow-hidden">
        <div className="relative z-10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <span className="w-8 h-8 rounded-lg bg-[#17243A] border border-[#C6A66B]/50 text-[#C6A66B] flex items-center justify-center font-bold text-sm">
                ✂️
              </span>
              <span className="text-xs font-bold text-[#E8D9B8] tracking-wide uppercase">
                {currentUser?.shop_name || 'Stitchly Studio'}
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              {language === 'kn' ? 'ನಮಸ್ಕಾರ, ಇಂದಿನ ಬೊಟಿಕ್ ವರದಿ' : 'Boutique Management Overview'}
            </h1>
            <p className="text-xs text-slate-300 font-medium">
              {new Date().toLocaleDateString(language === 'kn' ? 'kn-IN' : 'en-IN', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </p>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center space-x-2 flex-wrap self-stretch sm:self-auto">
            <Link
              to="/orders/new"
              className="flex-1 sm:flex-initial px-4 py-2 bg-[#C6A66B] hover:bg-[#b08e50] text-[#17243A] text-xs font-extrabold rounded-xl transition-all shadow-sm flex items-center justify-center space-x-1.5 active:scale-95"
            >
              <Plus className="w-4 h-4 text-[#17243A]" />
              <span>{t.navNewOrder}</span>
            </Link>
            <Link
              to="/customers"
              className="px-3.5 py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded-xl transition-all border border-white/20 flex items-center space-x-1.5"
            >
              <UserPlus className="w-4 h-4 text-[#C6A66B]" />
              <span className="hidden sm:inline">{t.addNewCustomer}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 4 Key Operational Metrics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
        
        {/* Today's Receipts */}
        <div className="studio-card p-4 sm:p-5 border-l-4 border-l-emerald-600">
          <div className="flex items-center justify-between">
            <span className="text-[10px] sm:text-xs font-bold text-[#788394] uppercase tracking-wider">
              {t.todayReceived}
            </span>
            <span className="p-1.5 rounded-lg bg-emerald-50 text-emerald-700">
              <IndianRupee className="w-4 h-4" />
            </span>
          </div>
          <span className="text-lg sm:text-2xl font-black text-[#17243A] mt-1.5 block">
            ₹{(summary?.today_received || 0).toLocaleString('en-IN')}
          </span>
          <span className="text-[10px] text-emerald-700 font-bold mt-1 block">
            Actual cash received today
          </span>
        </div>

        {/* Today's Expenses */}
        <div className="studio-card p-4 sm:p-5 border-l-4 border-l-rose-500">
          <div className="flex items-center justify-between">
            <span className="text-[10px] sm:text-xs font-bold text-[#788394] uppercase tracking-wider">
              {t.todayExpenses}
            </span>
            <span className="p-1.5 rounded-lg bg-rose-50 text-rose-600">
              <Receipt className="w-4 h-4" />
            </span>
          </div>
          <span className="text-lg sm:text-2xl font-black text-rose-600 mt-1.5 block">
            ₹{(summary?.today_expenses || 0).toLocaleString('en-IN')}
          </span>
          <span className="text-[10px] text-[#788394] mt-1 block">
            Materials & shop spending
          </span>
        </div>

        {/* Active In-Production Orders */}
        <div className="studio-card p-4 sm:p-5 border-l-4 border-l-[#17243A]">
          <div className="flex items-center justify-between">
            <span className="text-[10px] sm:text-xs font-bold text-[#788394] uppercase tracking-wider">
              {t.activeOrders}
            </span>
            <span className="p-1.5 rounded-lg bg-slate-100 text-[#17243A]">
              <ShoppingBag className="w-4 h-4 text-[#C6A66B]" />
            </span>
          </div>
          <span className="text-lg sm:text-2xl font-black text-[#17243A] mt-1.5 block">
            {summary?.orders_in_progress || 0}
          </span>
          <span className="text-[10px] text-[#788394] mt-1 block">
            Orders currently in workshop
          </span>
        </div>

        {/* Total Receivables */}
        <div className="studio-card p-4 sm:p-5 border-l-4 border-l-[#C6A66B]">
          <div className="flex items-center justify-between">
            <span className="text-[10px] sm:text-xs font-bold text-[#788394] uppercase tracking-wider">
              {t.totalOutstanding}
            </span>
            <span className="p-1.5 rounded-lg bg-[#FAF5EA] text-[#C6A66B]">
              <TrendingUp className="w-4 h-4" />
            </span>
          </div>
          <span className="text-lg sm:text-2xl font-black text-[#17243A] mt-1.5 block">
            ₹{(summary?.total_outstanding || 0).toLocaleString('en-IN')}
          </span>
          <span className="text-[10px] text-[#C6A66B] font-bold mt-1 block">
            Pending balance from clients
          </span>
        </div>

      </div>

      {/* Main 2-Column Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Left Column: Recent Orders (7 Cols) */}
        <div className="lg:col-span-7 studio-card p-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#E5E7EB]">
            <div>
              <h3 className="font-extrabold text-sm text-[#17243A] flex items-center space-x-2">
                <ShoppingBag className="w-4 h-4 text-[#C6A66B]" />
                <span>{t.recentOrdersTitle}</span>
              </h3>
            </div>
            <Link
              to="/orders"
              className="text-xs font-bold text-[#17243A] hover:text-[#C6A66B] flex items-center space-x-1"
            >
              <span>{t.viewAll}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {loading ? (
            <p className="text-center py-8 text-xs text-[#788394]">{t.loading}</p>
          ) : recentOrders.length === 0 ? (
            <div className="text-center py-10 space-y-2">
              <ShoppingBag className="w-8 h-8 text-slate-300 mx-auto" />
              <p className="text-xs text-[#788394]">No orders created yet.</p>
              <Link
                to="/orders/new"
                className="inline-block px-3 py-1.5 bg-[#17243A] text-[#E8D9B8] rounded-lg text-xs font-bold"
              >
                + Create First Order
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {recentOrders.map((order) => {
                const badge = getStatusBadge(order.status);
                return (
                  <Link
                    key={order.id}
                    to={`/orders/${order.id}`}
                    className="p-3.5 rounded-xl bg-[#F5F4F0] hover:bg-[#EAEFF5] border border-[#E5E7EB] transition-all flex items-center justify-between group block"
                  >
                    <div className="min-w-0 pr-2 space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="font-mono text-xs font-extrabold text-[#17243A]">
                          #{order.id}
                        </span>
                        <span className="font-extrabold text-xs text-[#17243A] truncate">
                          {order.customer_name || 'Client'}
                        </span>
                        <span className={`text-[10px] font-bold px-2 py-0.2 rounded border ${badge.bg}`}>
                          {badge.label}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2 text-[11px] text-[#788394]">
                        <span>{order.items.map((i) => `${i.garment_name} x ${i.quantity}`).join(', ')}</span>
                      </div>
                    </div>

                    <div className="text-right flex-shrink-0 flex items-center space-x-2">
                      <div>
                        <span className="text-xs font-black text-[#17243A] block">
                          ₹{order.total_amount}
                        </span>
                        {order.remaining_balance > 0 ? (
                          <span className="text-[10px] font-bold text-[#C6A66B] block">
                            Due: ₹{order.remaining_balance}
                          </span>
                        ) : (
                          <span className="text-[10px] font-bold text-emerald-700 block">
                            Paid
                          </span>
                        )}
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#17243A] transition-colors" />
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Column: Delivery Watch & Studio Shortcuts (5 Cols) */}
        <div className="lg:col-span-5 space-y-5">
          
          {/* Upcoming Delivery Watch */}
          <div className="studio-card p-5 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-[#E5E7EB]">
              <h3 className="font-extrabold text-xs text-[#17243A] uppercase tracking-wider flex items-center space-x-1.5">
                <Truck className="w-4 h-4 text-[#C6A66B]" />
                <span>Upcoming Deliveries Watch</span>
              </h3>
              <Link
                to="/deliveries"
                className="text-xs font-bold text-[#17243A] hover:text-[#C6A66B]"
              >
                {t.viewAll} →
              </Link>
            </div>

            {upcomingOrders.length === 0 ? (
              <p className="text-xs text-[#788394] py-4 text-center">
                No orders due in the next 3 days.
              </p>
            ) : (
              <div className="space-y-2">
                {upcomingOrders.map((ord) => (
                  <Link
                    key={ord.id}
                    to={`/orders/${ord.id}`}
                    className="p-2.5 rounded-xl bg-[#F5F4F0] hover:bg-slate-200 border border-[#E5E7EB] flex items-center justify-between text-xs transition-colors block"
                  >
                    <div>
                      <span className="font-bold text-[#17243A]">#{ord.id} {ord.customer_name}</span>
                      <span className="block text-[10px] text-[#788394]">
                        Target: {ord.expected_delivery_date ? new Date(ord.expected_delivery_date).toLocaleDateString() : 'N/A'}
                      </span>
                    </div>
                    <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-white text-[#17243A]">
                      {ord.status}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Studio Quick Navigation Cards */}
          <div className="studio-card p-5 space-y-3">
            <h3 className="font-extrabold text-xs text-[#17243A] uppercase tracking-wider pb-2 border-b border-[#E5E7EB]">
              Studio & Atelier Hub
            </h3>

            <div className="grid grid-cols-2 gap-2.5">
              <Link
                to="/gallery"
                className="p-3 bg-[#F5F4F0] hover:bg-[#FAF5EA] rounded-xl border border-[#E5E7EB] hover:border-[#C6A66B]/50 transition-all flex flex-col items-center text-center group"
              >
                <Palette className="w-5 h-5 text-[#C6A66B] mb-1 group-hover:scale-110 transition-transform" />
                <span className="text-xs font-bold text-[#17243A]">Design Studio</span>
                <span className="text-[10px] text-[#788394]">30+ Patterns</span>
              </Link>

              <Link
                to="/fabrics"
                className="p-3 bg-[#F5F4F0] hover:bg-[#FAF5EA] rounded-xl border border-[#E5E7EB] hover:border-[#C6A66B]/50 transition-all flex flex-col items-center text-center group"
              >
                <Layers className="w-5 h-5 text-[#C6A66B] mb-1 group-hover:scale-110 transition-transform" />
                <span className="text-xs font-bold text-[#17243A]">Fabric Swatches</span>
                <span className="text-[10px] text-[#788394]">Luxury Silks</span>
              </Link>

              <Link
                to="/measurements"
                className="p-3 bg-[#F5F4F0] hover:bg-[#FAF5EA] rounded-xl border border-[#E5E7EB] hover:border-[#C6A66B]/50 transition-all flex flex-col items-center text-center group"
              >
                <Ruler className="w-5 h-5 text-[#C6A66B] mb-1 group-hover:scale-110 transition-transform" />
                <span className="text-xs font-bold text-[#17243A]">Measurements</span>
                <span className="text-[10px] text-[#788394]">Digital Register</span>
              </Link>

              <Link
                to="/inventory"
                className="p-3 bg-[#F5F4F0] hover:bg-[#FAF5EA] rounded-xl border border-[#E5E7EB] hover:border-[#C6A66B]/50 transition-all flex flex-col items-center text-center group"
              >
                <Boxes className="w-5 h-5 text-[#C6A66B] mb-1 group-hover:scale-110 transition-transform" />
                <span className="text-xs font-bold text-[#17243A]">Inventory</span>
                <span className="text-[10px] text-[#788394]">Zips & Threads</span>
              </Link>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
