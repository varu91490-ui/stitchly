import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { customerService } from '../services/customers';
import { orderService } from '../services/orders';
import { paymentService } from '../services/payments';
import { measurementService } from '../services/measurements';
import { Customer, Order, Payment, Measurement } from '../types';
import { useTranslation } from '../i18n/LanguageContext';
import { MeasurementModal } from '../components/MeasurementModal';
import {
  Phone,
  IndianRupee,
  Plus,
  ShoppingBag,
  Receipt,
  ArrowLeft,
  X,
  Check,
  Calendar,
  Sparkles,
  Ruler,
  MapPin,
  ExternalLink,
  ChevronRight
} from 'lucide-react';

export const CustomerDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const customerId = parseInt(id || '0');
  const { t, language } = useTranslation();

  const [customer, setCustomer] = useState<Customer | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [measurements, setMeasurements] = useState<Measurement[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Measurement Modal
  const [showMeasModal, setShowMeasModal] = useState<boolean>(false);
  const [activeMeasurement, setActiveMeasurement] = useState<Measurement | null>(null);

  // Quick Payment Modal
  const [showPayModal, setShowPayModal] = useState<boolean>(false);
  const [payAmount, setPayAmount] = useState<string>('');
  const [payMethod, setPayMethod] = useState<'CASH' | 'UPI' | 'OTHER'>('CASH');
  const [payNotes, setPayNotes] = useState<string>('');
  const [submittingPay, setSubmittingPay] = useState<boolean>(false);
  const [payError, setPayError] = useState<string | null>(null);

  const loadData = async () => {
    if (!customerId) return;
    try {
      setLoading(true);
      const [cData, oData, pData, mData] = await Promise.all([
        customerService.get(customerId),
        orderService.list({ customer_id: customerId }),
        paymentService.list({ customer_id: customerId }),
        measurementService.getByCustomer(customerId),
      ]);
      setCustomer(cData);
      setOrders(oData);
      setPayments(pData);
      setMeasurements(mData);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [customerId]);

  const handleRecordPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(payAmount);
    if (!amt || amt <= 0) {
      setPayError(language === 'kn' ? 'ಸರಿಯಾದ ಪಾವತಿ ಮೊತ್ತವನ್ನು ನಮೂದಿಸಿ' : 'Please enter a valid amount');
      return;
    }
    setSubmittingPay(true);
    setPayError(null);

    try {
      await paymentService.create({
        customer_id: customerId,
        amount: amt,
        payment_method: payMethod,
        payment_type: amt >= (customer?.outstanding_balance || 0) ? 'FULL' : 'PARTIAL',
        notes: payNotes || undefined,
      });
      setShowPayModal(false);
      setPayAmount('');
      setPayNotes('');
      loadData();
    } catch (err: any) {
      setPayError(err.message || 'Payment recording failed');
    } finally {
      setSubmittingPay(false);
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

  if (loading) {
    return <div className="py-20 text-center text-[#788394] font-bold text-sm">{t.loading}</div>;
  }

  if (!customer) {
    return <div className="py-20 text-center text-rose-600 font-bold text-sm">{t.noCustomersFound}</div>;
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-300 max-w-4xl mx-auto">
      
      {/* Back Button and Title Header */}
      <div className="flex items-center space-x-3">
        <Link
          to="/customers"
          className="p-2.5 bg-white rounded-xl border border-[#E5E7EB] text-[#17243A] hover:bg-[#F5F4F0] shadow-xs transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div className="min-w-0">
          <h2 className="text-xl sm:text-2xl font-black text-[#17243A] truncate">{customer.name}</h2>
          <div className="flex items-center space-x-3 text-xs text-[#788394] font-medium mt-0.5 flex-wrap">
            {customer.phone && (
              <span className="flex items-center space-x-1">
                <Phone className="w-3.5 h-3.5 text-[#C6A66B]" />
                <span>{customer.phone}</span>
              </span>
            )}
            {customer.address && (
              <span className="flex items-center space-x-1">
                <MapPin className="w-3.5 h-3.5 text-[#C6A66B]" />
                <span>{customer.address}</span>
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Financial Overview Card */}
      <div className="studio-card p-5 space-y-4">
        <div className="grid grid-cols-3 gap-2 text-center divide-x divide-[#E5E7EB]">
          <div>
            <span className="text-[10px] sm:text-[11px] font-bold text-[#788394] uppercase tracking-wider block">
              Total Business Value
            </span>
            <p className="text-lg sm:text-2xl font-black text-[#17243A] mt-1">₹{customer.total_order_value}</p>
          </div>
          <div>
            <span className="text-[10px] sm:text-[11px] font-bold text-emerald-800 uppercase tracking-wider block">
              {t.advancePaid}
            </span>
            <p className="text-lg sm:text-2xl font-black text-emerald-700 mt-1">₹{customer.total_paid}</p>
          </div>
          <div>
            <span className="text-[10px] sm:text-[11px] font-bold text-[#788394] uppercase tracking-wider block">
              {t.balanceDue}
            </span>
            <p className={`text-lg sm:text-2xl font-black mt-1 ${customer.outstanding_balance > 0 ? 'text-[#C6A66B]' : 'text-emerald-700'}`}>
              ₹{customer.outstanding_balance}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-2 pt-3 border-t border-[#E5E7EB]">
          <button
            onClick={() => setShowPayModal(true)}
            className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs shadow-xs flex items-center justify-center space-x-1.5 transition-all"
          >
            <IndianRupee className="w-4 h-4" />
            <span>Record Payment</span>
          </button>
          <Link
            to={`/orders/new?customer_id=${customer.id}`}
            className="flex-1 py-2.5 bg-[#17243A] hover:bg-[#233653] text-[#E8D9B8] hover:text-white rounded-xl font-bold text-xs shadow-xs flex items-center justify-center space-x-1.5 transition-all"
          >
            <Plus className="w-4 h-4 text-[#C6A66B]" />
            <span>{t.createNewOrder}</span>
          </Link>
        </div>
      </div>

      {/* Customer Measurements Profile Card */}
      <div className="studio-card p-5 space-y-3">
        <div className="flex items-center justify-between pb-3 border-b border-[#E5E7EB]">
          <h3 className="font-black text-xs text-[#17243A] uppercase tracking-wider flex items-center space-x-2">
            <Ruler className="w-4 h-4 text-[#C6A66B]" />
            <span>{t.measurementsTitle} ({measurements.length})</span>
          </h3>
          <div className="flex items-center space-x-2">
            <Link
              to={`/measurements?customer_id=${customer.id}`}
              className="text-xs font-bold text-[#17243A] hover:text-[#C6A66B] flex items-center space-x-1"
            >
              <span>Manage in Register</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {measurements.length === 0 ? (
          <div className="text-center py-6">
            <p className="text-xs text-[#788394]">No measurements saved yet for this customer.</p>
            <Link
              to={`/measurements?customer_id=${customer.id}`}
              className="inline-block mt-2 px-3 py-1.5 bg-[#17243A] text-[#E8D9B8] rounded-lg text-xs font-bold"
            >
              + Record Measurement
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {measurements.map((m) => {
              let parsed: Record<string, string> = {};
              try {
                parsed = typeof m.measurements_data === 'string' ? JSON.parse(m.measurements_data) : m.measurements_data || {};
              } catch {
                parsed = {};
              }

              return (
                <div key={m.id} className="p-3 bg-[#F5F4F0] rounded-xl border border-[#E5E7EB] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-black text-xs text-[#17243A] uppercase">
                      {m.garment_type}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-white text-[#C6A66B] font-bold">
                      {m.unit}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-1.5 text-[11px]">
                    {Object.entries(parsed).slice(0, 4).map(([k, v]) => (
                      <div key={k} className="truncate">
                        <span className="text-[#788394] capitalize">{k}: </span>
                        <strong className="text-[#17243A]">{v}{m.unit === 'cm' ? 'cm' : '"'}</strong>
                      </div>
                    ))}
                  </div>

                  <div className="pt-1 flex items-center justify-between text-[11px] border-t border-[#E5E7EB]">
                    <span className="text-[#788394]">{new Date(m.created_at).toLocaleDateString()}</span>
                    <Link
                      to={`/orders/new?customer_id=${customer.id}&measurement_id=${m.id}`}
                      className="font-bold text-[#C6A66B] hover:underline"
                    >
                      Use in Order →
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Orders History List */}
      <div className="studio-card p-5 space-y-3">
        <h3 className="font-black text-xs text-[#17243A] uppercase tracking-wider flex items-center space-x-2 pb-3 border-b border-[#E5E7EB]">
          <ShoppingBag className="w-4 h-4 text-[#C6A66B]" />
          <span>Customer Orders History ({orders.length})</span>
        </h3>

        {orders.length === 0 ? (
          <p className="text-xs text-[#788394] text-center py-6">No previous orders for this client.</p>
        ) : (
          <div className="space-y-2.5">
            {orders.map((order) => {
              const badge = getStatusBadge(order.status);
              return (
                <Link
                  key={order.id}
                  to={`/orders/${order.id}`}
                  className="p-3 bg-[#F5F4F0] hover:bg-slate-200 rounded-xl border border-[#E5E7EB] flex items-center justify-between text-xs transition-colors block"
                >
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-mono font-bold text-[#17243A]">#{order.id}</span>
                      <span className={`text-[10px] font-bold px-2 py-0.2 rounded border ${badge.bg}`}>
                        {badge.label}
                      </span>
                    </div>
                    <span className="text-[11px] text-[#788394] mt-0.5 block">
                      {order.items.map((i) => `${i.garment_name} x ${i.quantity}`).join(', ')}
                    </span>
                  </div>

                  <div className="text-right flex items-center space-x-2">
                    <div>
                      <span className="font-black text-[#17243A] block">₹{order.total_amount}</span>
                      {order.remaining_balance > 0 ? (
                        <span className="text-[10px] text-[#C6A66B] font-bold block">Due: ₹{order.remaining_balance}</span>
                      ) : (
                        <span className="text-[10px] text-emerald-700 font-bold block">Paid</span>
                      )}
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>

      {/* Quick Payment Modal */}
      {showPayModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs">
          <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-[#E5E7EB] overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-[#E5E7EB] bg-[#F5F4F0]">
              <span className="font-black text-sm text-[#17243A]">Record Payment from {customer.name}</span>
              <button
                type="button"
                onClick={() => setShowPayModal(false)}
                className="p-1 rounded-lg hover:bg-slate-200 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleRecordPayment} className="p-5 space-y-4">
              {payError && (
                <div className="p-2.5 rounded-xl bg-red-50 text-red-700 text-xs font-bold border border-red-200">
                  {payError}
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-[#202B3C] mb-1">
                  Payment Amount (₹) *
                </label>
                <input
                  type="number"
                  step="1"
                  value={payAmount}
                  onChange={(e) => setPayAmount(e.target.value)}
                  required
                  min="1"
                  className="w-full px-3 py-2 bg-[#F5F4F0] border border-[#E5E7EB] rounded-xl text-sm font-black text-[#17243A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C6A66B]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#202B3C] mb-1">
                  Payment Method
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['CASH', 'UPI', 'OTHER'] as const).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPayMethod(method)}
                      className={`py-2 text-xs font-bold rounded-xl border transition-all ${
                        payMethod === method
                          ? 'bg-[#17243A] text-[#E8D9B8] border-[#C6A66B]'
                          : 'bg-[#F5F4F0] text-[#202B3C] border-[#E5E7EB]'
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#202B3C] mb-1">
                  Notes
                </label>
                <input
                  type="text"
                  value={payNotes}
                  onChange={(e) => setPayNotes(e.target.value)}
                  placeholder="e.g. Settlement receipt"
                  className="w-full px-3 py-2 bg-[#F5F4F0] border border-[#E5E7EB] rounded-xl text-xs font-medium text-[#202B3C]"
                />
              </div>

              <div className="pt-2 flex space-x-2">
                <button
                  type="button"
                  onClick={() => setShowPayModal(false)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-600"
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  disabled={submittingPay}
                  className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black shadow-xs transition-all"
                >
                  {submittingPay ? t.loading : t.confirm}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
