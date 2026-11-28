import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { orderService } from '../services/orders';
import { Order } from '../types';
import { useTranslation } from '../i18n/LanguageContext';
import { ShoppingBag, Plus, Calendar, ChevronRight, CheckCircle2 } from 'lucide-react';

export const OrdersPage: React.FC = () => {
  const { t, language } = useTranslation();
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedStatus, setSelectedStatus] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);

  const statusFilters = [
    { key: '', label: language === 'kn' ? 'ಎಲ್ಲಾ (All)' : language === 'hi' ? 'सभी (All)' : 'All' },
    { key: 'NEW', label: t.statusNew },
    { key: 'IN_PROGRESS', label: t.statusStitching },
    { key: 'READY', label: t.statusReady },
    { key: 'DELIVERED', label: t.statusDelivered },
  ];

  const fetchOrders = async (status: string) => {
    try {
      setLoading(true);
      const data = await orderService.list({ status: status || undefined });
      setOrders(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders(selectedStatus);

    const handleUpdate = () => fetchOrders(selectedStatus);
    window.addEventListener('order_updated', handleUpdate);
    return () => window.removeEventListener('order_updated', handleUpdate);
  }, [selectedStatus]);

  const handleQuickStatusChange = async (orderId: number, newStatus: string) => {
    try {
      await orderService.update(orderId, { status: newStatus });
      fetchOrders(selectedStatus);
    } catch (err) {
      console.error('Failed to update order status:', err);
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
    if (s === 'MEASURED') {
      return { label: t.statusMeasured, bg: 'bg-blue-100 text-blue-800 border-blue-300' };
    }
    return { label: t.statusNew, bg: 'bg-slate-100 text-slate-800 border-slate-300' };
  };

  return (
    <div className="space-y-4 animate-fadeIn">
      
      {/* Page Title & Add Button */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-[#29213D] flex items-center space-x-2">
            <ShoppingBag className="w-6 h-6 text-[#7653C9]" />
            <span>{t.navOrders}</span>
          </h2>
          <p className="text-xs text-slate-500 font-semibold">
            {orders.length} {language === 'kn' ? 'ಆರ್ಡರ್‌ಗಳು' : language === 'hi' ? 'ऑर्डर' : 'orders'}
          </p>
        </div>

        <Link
          to="/orders/new"
          className="px-4 py-2.5 bg-[#7653C9] hover:bg-[#603FA8] text-white rounded-2xl font-black text-xs sm:text-sm shadow-royal flex items-center space-x-1.5 transition-all active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>{t.navNewOrder}</span>
        </Link>
      </div>

      {/* Status Filter Pills */}
      <div className="flex space-x-2 overflow-x-auto pb-1 scrollbar-none">
        {statusFilters.map((f) => (
          <button
            key={f.key}
            onClick={() => setSelectedStatus(f.key)}
            className={`px-4 py-2 rounded-2xl text-xs font-black whitespace-nowrap transition-all shadow-sm ${
              selectedStatus === f.key
                ? 'bg-[#7653C9] text-white shadow-royal'
                : 'bg-white text-slate-600 border border-[#DDD0FF] hover:bg-[#F7F4FF]'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Orders List */}
      {loading ? (
        <div className="py-12 text-center text-slate-400 font-bold">{t.loading}</div>
      ) : orders.length === 0 ? (
        <div className="royal-card p-8 text-center shadow-royal space-y-3">
          <p className="text-slate-500 font-bold">
            {language === 'kn' ? 'ಯಾವುದೇ ಆರ್ಡರ್‌ಗಳು ಕಂಡುಬಂದಿಲ್ಲ' : language === 'hi' ? 'कोई ऑर्डर नहीं मिला' : 'No orders found'}
          </p>
          <Link
            to="/orders/new"
            className="inline-block px-5 py-2.5 bg-[#7653C9] text-white rounded-2xl text-xs font-black shadow-royal"
          >
            {t.createNewOrder}
          </Link>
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
                      <span className={`text-[10px] sm:text-xs font-bold px-2.5 py-0.5 rounded-full border ${badge.bg}`}>
                        {badge.label}
                      </span>
                    </div>

                    <p className="text-xs text-slate-500 font-semibold mt-1">
                      {order.items.map((it) => `${it.garment_name} (${it.quantity})`).join(', ') || t.garments}
                    </p>

                    <div className="flex items-center space-x-4 text-xs text-slate-500 mt-2">
                      <span>{t.date}: {new Date(order.order_date).toLocaleDateString(language === 'kn' ? 'kn-IN' : 'en-IN')}</span>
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

                    {order.status !== 'DELIVERED' && (
                      <div className="flex space-x-1.5 mt-2">
                        {order.status !== 'READY' ? (
                          <button
                            type="button"
                            onClick={() => handleQuickStatusChange(order.id, 'READY')}
                            className="px-2.5 py-1 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-[11px] font-bold shadow-sm transition-all"
                          >
                            ✓ {t.statusReady}
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleQuickStatusChange(order.id, 'DELIVERED')}
                            className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-[11px] font-bold shadow-sm transition-all"
                          >
                            ✓ {t.statusDelivered}
                          </button>
                        )}
                      </div>
                    )}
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
