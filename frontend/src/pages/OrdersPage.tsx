import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { orderService } from '../services/orders';
import { Order } from '../types';
import { useTranslation } from '../i18n/LanguageContext';
import {
  ShoppingBag,
  Plus,
  Calendar,
  Search,
  Clock,
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  Filter,
  User,
  Scissors
} from 'lucide-react';

export const OrdersPage: React.FC = () => {
  const { t, language } = useTranslation();
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedStatus, setSelectedStatus] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);

  const statusFilters = [
    { key: '', label: 'All Orders' },
    { key: 'NEW', label: t.statusNew },
    { key: 'MEASURED', label: t.statusMeasured },
    { key: 'CUTTING', label: t.statusCutting },
    { key: 'STITCHING', label: t.statusStitching },
    { key: 'FINISHING', label: t.statusFinishing },
    { key: 'READY', label: t.statusReady },
    { key: 'DELIVERED', label: t.statusDelivered },
  ];

  const fetchOrders = async (status: string) => {
    try {
      setLoading(true);
      const data = await orderService.list({ status: status || undefined });
      setOrders(data);
    } catch (err) {
      console.error('Failed to load orders:', err);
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
      console.error('Failed to update status:', err);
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
    if (s === 'STITCHING' || s === 'CUTTING' || s === 'FINISHING' || s === 'IN_PROGRESS') {
      return { label: s, bg: 'bg-amber-50 text-amber-900 border-amber-300' };
    }
    if (s === 'MEASURED') {
      return { label: t.statusMeasured, bg: 'bg-blue-50 text-blue-800 border-blue-300' };
    }
    return { label: t.statusNew, bg: 'bg-[#FAF5EA] text-[#C6A66B] border-[#C6A66B]/40' };
  };

  const isOverdue = (order: Order) => {
    if (order.status === 'DELIVERED' || order.status === 'CANCELLED') return false;
    if (!order.expected_delivery_date) return false;
    return new Date(order.expected_delivery_date) < new Date();
  };

  const isDueSoon = (order: Order) => {
    if (order.status === 'DELIVERED' || order.status === 'CANCELLED') return false;
    if (!order.expected_delivery_date) return false;
    const diff = (new Date(order.expected_delivery_date).getTime() - Date.now()) / (1000 * 3600 * 24);
    return diff >= 0 && diff <= 3;
  };

  const filteredOrders = orders.filter((o) => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      String(o.id).includes(q) ||
      (o.customer_name && o.customer_name.toLowerCase().includes(q)) ||
      (o.items && o.items.some((it) => it.garment_name.toLowerCase().includes(q)))
    );
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-[#17243A] flex items-center space-x-2">
            <ShoppingBag className="w-6 h-6 text-[#C6A66B]" />
            <span>{t.allOrders}</span>
          </h2>
          <p className="text-xs text-[#788394] font-medium mt-0.5">
            {orders.length} {language === 'kn' ? 'ಆರ್ಡರ್‌ಗಳು ಲಭ್ಯವಿದೆ' : 'active boutique tailoring orders'}
          </p>
        </div>

        <Link
          to="/orders/new"
          className="flex items-center space-x-1.5 px-4 py-2 bg-[#17243A] hover:bg-[#233653] text-[#E8D9B8] hover:text-white rounded-xl text-xs font-black shadow-sm transition-all border border-[#C6A66B]/30 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4 text-[#C6A66B]" />
          <span>{t.createNewOrder}</span>
        </Link>
      </div>

      {/* Filter and Search Bar */}
      <div className="studio-card p-3 sm:p-4 space-y-3">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          
          {/* Status Pills */}
          <div className="flex space-x-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
            {statusFilters.map((f) => (
              <button
                key={f.key}
                onClick={() => setSelectedStatus(f.key)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  selectedStatus === f.key
                    ? 'bg-[#17243A] text-[#E8D9B8] shadow-xs'
                    : 'bg-[#F5F4F0] text-[#202B3C] hover:bg-slate-200'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72 flex-shrink-0">
            <Search className="w-4 h-4 text-[#788394] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by order #, client name..."
              className="w-full pl-9 pr-3 py-1.5 bg-[#F5F4F0] border border-[#E5E7EB] rounded-xl text-xs font-medium text-[#202B3C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C6A66B]"
            />
          </div>

        </div>
      </div>

      {/* Orders List */}
      {loading ? (
        <div className="py-20 text-center text-[#788394] font-bold text-sm">
          {t.loading}
        </div>
      ) : filteredOrders.length === 0 ? (
        <div className="py-20 text-center studio-card p-8">
          <ShoppingBag className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <p className="text-sm font-bold text-[#202B3C]">No orders found</p>
          <p className="text-xs text-[#788394] mt-1">Try changing filters or create a new order.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3.5">
          {filteredOrders.map((order) => {
            const badge = getStatusBadge(order.status);
            const overdue = isOverdue(order);
            const dueSoon = isDueSoon(order);

            return (
              <div
                key={order.id}
                className="studio-card p-4 sm:p-5 hover:shadow-studio transition-all border border-[#E5E7EB] hover:border-[#C6A66B]/50 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                {/* Left: Order Info & Customer */}
                <div className="space-y-2 min-w-0">
                  <div className="flex items-center space-x-2.5 flex-wrap">
                    <span className="font-mono text-xs font-extrabold px-2.5 py-0.5 rounded-lg bg-[#17243A] text-[#C6A66B]">
                      #{order.id}
                    </span>
                    <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md border ${badge.bg}`}>
                      {badge.label}
                    </span>
                    {overdue && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-rose-50 text-rose-700 border border-rose-200 flex items-center space-x-1">
                        <AlertTriangle className="w-3 h-3" />
                        <span>OVERDUE</span>
                      </span>
                    )}
                    {dueSoon && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200 flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>DUE SOON</span>
                      </span>
                    )}
                  </div>

                  <div>
                    <Link
                      to={`/customers/${order.customer_id}`}
                      className="text-base font-extrabold text-[#17243A] hover:text-[#C6A66B] transition-colors"
                    >
                      {order.customer_name || 'Client'}
                    </Link>
                    <div className="flex items-center space-x-3 text-xs text-[#788394] mt-0.5 font-medium">
                      <span>{t.date}: {new Date(order.order_date).toLocaleDateString()}</span>
                      {order.expected_delivery_date && (
                        <span>
                          • {t.deliveryDate}: <strong className="text-[#17243A]">{new Date(order.expected_delivery_date).toLocaleDateString()}</strong>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Garment Chips */}
                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {order.items.map((it, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center space-x-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-[#F5F4F0] text-[#202B3C] border border-[#E5E7EB]"
                      >
                        <Scissors className="w-3 h-3 text-[#C6A66B]" />
                        <span>{it.garment_name} x {it.quantity}</span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right: Financial Balances & Actions */}
                <div className="flex items-center justify-between md:justify-end space-x-4 pt-3 md:pt-0 border-t md:border-t-0 border-[#E5E7EB]">
                  <div className="text-right">
                    <span className="text-[10px] font-bold text-[#788394] uppercase tracking-wider block">
                      Total: ₹{order.total_amount}
                    </span>
                    <span className="text-sm font-black text-[#17243A] block">
                      ₹{order.remaining_balance > 0 ? `Due: ₹${order.remaining_balance}` : 'Fully Paid'}
                    </span>
                    <span className="text-[10px] text-emerald-700 font-bold block">
                      Paid: ₹{order.paid_amount}
                    </span>
                  </div>

                  <Link
                    to={`/orders/${order.id}`}
                    className="p-2.5 rounded-xl bg-[#F5F4F0] hover:bg-[#17243A] text-slate-700 hover:text-[#E8D9B8] transition-all flex items-center justify-center border border-[#E5E7EB]"
                    title="View Full Order Details"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </Link>
                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
