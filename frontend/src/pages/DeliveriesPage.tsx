import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { orderService } from '../services/orders';
import { Order } from '../types';
import { useTranslation } from '../i18n/LanguageContext';
import { Truck, Calendar, Clock, AlertTriangle, PackageCheck } from 'lucide-react';

export const DeliveriesPage: React.FC = () => {
  const { t, language } = useTranslation();
  const [activeTab, setActiveTab] = useState<string>('today');
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const tabs = [
    { key: 'today', label: t.todayDeliveries, icon: Calendar },
    { key: 'tomorrow', label: language === 'kn' ? 'ನಾಳೆ (Tomorrow)' : language === 'hi' ? 'कल (Tomorrow)' : 'Tomorrow', icon: Clock },
    { key: 'overdue', label: t.overdueDeliveries, icon: AlertTriangle },
    { key: 'upcoming', label: t.upcomingDeliveries, icon: Truck },
  ];

  const fetchDeliveries = async (tab: string) => {
    try {
      setLoading(true);
      const data = await orderService.list({ delivery_filter: tab });
      setOrders(data);
    } catch (err) {
      console.error(err);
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
      return { label: t.statusReady, bg: 'bg-emerald-100 text-emerald-800 border-emerald-300' };
    }
    if (s === 'DELIVERED') {
      return { label: t.statusDelivered, bg: 'bg-purple-100 text-purple-800 border-purple-300' };
    }
    if (s === 'CUTTING' || s === 'STITCHING' || s === 'FINISHING' || s === 'IN_PROGRESS') {
      return { label: t.statusStitching, bg: 'bg-amber-100 text-amber-900 border-amber-300' };
    }
    return { label: t.statusNew, bg: 'bg-slate-100 text-slate-800 border-slate-300' };
  };

  return (
    <div className="space-y-4 animate-fadeIn">
      
      {/* Title */}
      <div>
        <h2 className="text-xl sm:text-2xl font-black text-[#29213D] flex items-center space-x-2">
          <Truck className="w-6 h-6 text-[#7653C9]" />
          <span>{t.deliveriesTitle}</span>
        </h2>
        <p className="text-xs text-slate-500 font-semibold">{t.appTagline}</p>
      </div>

      {/* Filter Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`py-2.5 px-3 rounded-2xl border text-xs sm:text-sm font-black flex items-center justify-center space-x-1.5 transition-all shadow-sm ${
                isActive
                  ? 'bg-[#7653C9] text-white border-[#7653C9] shadow-royal'
                  : 'bg-white text-[#29213D] border-[#DDD0FF] hover:bg-[#F7F4FF]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="truncate">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Orders List */}
      {loading ? (
        <div className="py-12 text-center text-slate-400 font-bold">{t.loading}</div>
      ) : orders.length === 0 ? (
        <div className="royal-card p-8 text-center shadow-royal space-y-2">
          <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto text-emerald-600">
            <PackageCheck className="w-8 h-8" />
          </div>
          <p className="text-[#29213D] font-black text-base">
            {language === 'kn' ? 'ಈ ವಿಭಾಗದಲ್ಲಿ ಯಾವುದೇ ಬಾಕಿ ವಿತರಣೆಗಳಿಲ್ಲ!' : 'No pending deliveries in this category!'}
          </p>
          <p className="text-xs text-slate-400 font-medium">
            {language === 'kn' ? 'ಎಲ್ಲಾ ಬಟ್ಟೆಗಳು ಸಮಯಕ್ಕೆ ಸರಿಯಾಗಿ ವಿತರಿಸಲಾಗಿವೆ.' : 'All client garments are up to date.'}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((order) => {
            const badge = getStatusBadge(order.status);
            return (
              <div
                key={order.id}
                className="royal-card p-4 hover:border-[#7653C9]/40 shadow-royal transition-all"
              >
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2">
                  <Link to={`/orders/${order.id}`} className="min-w-0 flex-1 block">
                    <div className="flex items-center space-x-2">
                      <span className="font-extrabold text-sm text-[#7653C9]">#{order.id}</span>
                      <h3 className="font-black text-base text-[#29213D] truncate">{order.customer_name || t.customerName}</h3>
                      <span className={`text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-full border ${badge.bg}`}>
                        {badge.label}
                      </span>
                    </div>

                    <p className="text-xs text-slate-500 font-semibold mt-1">
                      {order.items.map((it) => `${it.garment_name} (${it.quantity})`).join(', ') || t.garments}
                    </p>

                    <div className="flex items-center space-x-3 text-xs text-slate-500 mt-2">
                      {order.expected_delivery_date && (
                        <span className="flex items-center space-x-1 text-[#7653C9] font-bold">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{t.deliveryDate}: {new Date(order.expected_delivery_date).toLocaleDateString(language === 'kn' ? 'kn-IN' : 'en-IN')}</span>
                        </span>
                      )}
                    </div>
                  </Link>

                  <div className="flex sm:flex-col justify-between sm:items-end border-t sm:border-t-0 pt-2 sm:pt-0 border-[#DDD0FF]/40">
                    <div className="text-left sm:text-right">
                      <p className="text-xs text-slate-500 font-bold">{t.totalAmount}: ₹{order.total_amount}</p>
                      <p className={`text-sm font-black ${order.remaining_balance > 0 ? 'text-rose-600' : 'text-emerald-700'}`}>
                        {t.balanceDue}: ₹{order.remaining_balance}
                      </p>
                    </div>

                    <div className="flex space-x-1.5 mt-2">
                      {order.status !== 'READY' && order.status !== 'DELIVERED' && (
                        <button
                          type="button"
                          onClick={() => handleMarkReady(order.id)}
                          className="px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-xs font-bold shadow-sm transition-all"
                        >
                          ✓ {t.statusReady}
                        </button>
                      )}
                      {order.status !== 'DELIVERED' && (
                        <button
                          type="button"
                          onClick={() => handleMarkDelivered(order.id)}
                          className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-sm transition-all"
                        >
                          ✓ {t.markDelivered}
                        </button>
                      )}
                    </div>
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
