import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { orderService } from '../services/orders';
import { Order } from '../types';
import { useTranslation } from '../i18n/LanguageContext';
import {
  Truck,
  Calendar,
  Clock,
  AlertTriangle,
  PackageCheck,
  CheckCircle2,
  Phone,
  MessageCircle,
  Scissors
} from 'lucide-react';

export const DeliveriesPage: React.FC = () => {
  const { t, language } = useTranslation();
  const [activeTab, setActiveTab] = useState<string>('today');
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const tabs = [
    { key: 'today', label: t.todayDeliveries, icon: Calendar },
    { key: 'upcoming', label: t.upcomingDeliveries, icon: Truck },
    { key: 'overdue', label: t.overdueDeliveries, icon: AlertTriangle },
    { key: 'ready', label: language === 'kn' ? 'ಸಂಗ್ರಹಣೆಗೆ ಸಿದ್ಧ (Ready)' : 'Ready for Pickup', icon: PackageCheck },
    { key: 'delivered', label: language === 'kn' ? 'ವಿತರಿಸಲಾದ (Delivered)' : 'Delivered History', icon: CheckCircle2 },
  ];

  const fetchDeliveries = async (tab: string) => {
    try {
      setLoading(true);
      let filterParam: string | undefined = tab;
      let statusParam: string | undefined = undefined;

      if (tab === 'ready') {
        filterParam = undefined;
        statusParam = 'READY';
      } else if (tab === 'delivered') {
        filterParam = undefined;
        statusParam = 'DELIVERED';
      }

      const data = await orderService.list({
        delivery_filter: filterParam,
        status: statusParam,
      });
      setOrders(data);
    } catch (err) {
      console.error('Failed to load deliveries:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDeliveries(activeTab);
  }, [activeTab]);

  const handleMarkDelivered = async (orderId: number) => {
    try {
      await orderService.update(orderId, { status: 'DELIVERED' });
      fetchDeliveries(activeTab);
    } catch (err) {
      console.error(err);
    }
  };

  const handleMarkReady = async (orderId: number) => {
    try {
      await orderService.update(orderId, { status: 'READY' });
      fetchDeliveries(activeTab);
    } catch (err) {
      console.error(err);
    }
  };

  const getStatusBadge = (status: string) => {
    const s = status.toUpperCase();
    if (s === 'READY') {
      return { label: t.statusReady, bg: 'bg-emerald-50 text-emerald-800 border-emerald-300' };
    }
    if (s === 'DELIVERED') {
      return { label: t.statusDelivered, bg: 'bg-slate-100 text-slate-700 border-slate-300' };
    }
    if (s === 'CUTTING' || s === 'STITCHING' || s === 'FINISHING' || s === 'IN_PROGRESS') {
      return { label: t.statusStitching, bg: 'bg-amber-50 text-amber-900 border-amber-300' };
    }
    return { label: t.statusNew, bg: 'bg-[#FAF5EA] text-[#C6A66B] border-[#C6A66B]/40' };
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Title */}
      <div>
        <h2 className="text-xl sm:text-2xl font-black text-[#17243A] flex items-center space-x-2">
          <Truck className="w-6 h-6 text-[#C6A66B]" />
          <span>{t.deliveriesTitle}</span>
        </h2>
        <p className="text-xs text-[#788394] font-medium mt-0.5">
          {language === 'kn'
            ? 'ದಿನಾಂಕವಾರು ವಿತರಣೆಗಳು, ಗಡುವುಗಳು ಹಾಗೂ ಪಿಕಪ್ ವೇಳಾಪಟ್ಟಿ'
            : 'Delivery schedules, overdue tracking & completed handovers'}
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex space-x-1.5 overflow-x-auto pb-1 scrollbar-none">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`py-2 px-3.5 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-all whitespace-nowrap ${
                isActive
                  ? 'bg-[#17243A] text-[#E8D9B8] shadow-xs'
                  : 'bg-white border border-[#E5E7EB] text-[#202B3C] hover:bg-slate-50'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#C6A66B]' : 'text-slate-400'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Delivery Cards List */}
      {loading ? (
        <div className="py-20 text-center text-[#788394] font-bold text-sm">
          {t.loading}
        </div>
      ) : orders.length === 0 ? (
        <div className="py-20 text-center studio-card p-8">
          <Truck className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <p className="text-sm font-bold text-[#202B3C]">No orders in this delivery view</p>
          <p className="text-xs text-[#788394] mt-1">All scheduled orders are up-to-date.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3.5">
          {orders.map((order) => {
            const badge = getStatusBadge(order.status);
            const isReady = order.status === 'READY';
            const isDelivered = order.status === 'DELIVERED';

            return (
              <div
                key={order.id}
                className="studio-card p-4 sm:p-5 hover:shadow-studio transition-all border border-[#E5E7EB] hover:border-[#C6A66B]/50 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex items-center space-x-2">
                    <span className="font-mono text-xs font-extrabold px-2.5 py-0.5 rounded-lg bg-[#17243A] text-[#C6A66B]">
                      #{order.id}
                    </span>
                    <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md border ${badge.bg}`}>
                      {badge.label}
                    </span>
                    {activeTab === 'overdue' && (
                      <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-rose-50 text-rose-700 border border-rose-200">
                        OVERDUE
                      </span>
                    )}
                  </div>

                  <div>
                    <Link
                      to={`/customers/${order.customer_id}`}
                      className="text-base font-extrabold text-[#17243A] hover:text-[#C6A66B]"
                    >
                      {order.customer_name || 'Client'}
                    </Link>
                    <div className="flex items-center space-x-2 text-xs text-[#788394] mt-0.5 font-medium">
                      <span>{t.deliveryDate}:</span>
                      <strong className="text-[#17243A]">
                        {order.expected_delivery_date
                          ? new Date(order.expected_delivery_date).toLocaleDateString()
                          : 'As agreed'}
                      </strong>
                    </div>
                  </div>

                  {/* Garment summary */}
                  <div className="flex flex-wrap gap-1 pt-0.5">
                    {order.items.map((it, idx) => (
                      <span
                        key={idx}
                        className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-[#F5F4F0] text-[#202B3C] border border-[#E5E7EB]"
                      >
                        {it.garment_name} x {it.quantity}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right: Actions & Balance */}
                <div className="flex items-center justify-between md:justify-end space-x-3 pt-3 md:pt-0 border-t md:border-t-0 border-[#E5E7EB]">
                  <div className="text-right">
                    <span className="text-xs font-black text-[#17243A] block">
                      {order.remaining_balance > 0 ? `Due: ₹${order.remaining_balance}` : 'Paid in Full'}
                    </span>
                    <span className="text-[10px] text-[#788394] block">
                      Total: ₹{order.total_amount}
                    </span>
                  </div>

                  <div className="flex items-center space-x-1.5">
                    {!isReady && !isDelivered && (
                      <button
                        type="button"
                        onClick={() => handleMarkReady(order.id)}
                        className="px-3 py-1.5 bg-[#F5F4F0] hover:bg-slate-200 text-[#17243A] rounded-xl text-xs font-bold border border-[#E5E7EB]"
                      >
                        Mark Ready
                      </button>
                    )}

                    {!isDelivered && (
                      <button
                        type="button"
                        onClick={() => handleMarkDelivered(order.id)}
                        className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-black shadow-xs"
                      >
                        {t.markDelivered}
                      </button>
                    )}

                    <Link
                      to={`/orders/${order.id}`}
                      className="px-3 py-1.5 bg-[#17243A] hover:bg-[#233653] text-[#E8D9B8] hover:text-white rounded-xl text-xs font-bold"
                    >
                      Details
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
