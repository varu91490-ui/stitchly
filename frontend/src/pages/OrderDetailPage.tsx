import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { orderService } from '../services/orders';
import { paymentService } from '../services/payments';
import { Order, Payment } from '../types';
import { useTranslation } from '../i18n/LanguageContext';
import {
  ShoppingBag,
  ArrowLeft,
  Calendar,
  IndianRupee,
  CheckCircle2,
  Clock,
  User,
  Plus,
  X,
  Check,
  Edit2,
  MessageCircle,
  Scissors,
  FileText,
  Printer,
  Palette,
  Layers,
  Ruler
} from 'lucide-react';
import { ReceiptModal } from '../components/ReceiptModal';

export const OrderDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const orderId = parseInt(id || '0');
  const navigate = useNavigate();
  const { t, language } = useTranslation();

  const [order, setOrder] = useState<Order | null>(null);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Pay Modal
  const [showPayModal, setShowPayModal] = useState<boolean>(false);
  const [showReceiptModal, setShowReceiptModal] = useState<boolean>(false);
  const [payAmount, setPayAmount] = useState<string>('');
  const [payMethod, setPayMethod] = useState<'CASH' | 'UPI' | 'OTHER'>('CASH');
  const [payNotes, setPayNotes] = useState<string>('');
  const [submittingPay, setSubmittingPay] = useState<boolean>(false);
  const [payError, setPayError] = useState<string | null>(null);

  const loadOrder = async () => {
    if (!orderId) return;
    try {
      setLoading(true);
      const [oData, pData] = await Promise.all([
        orderService.get(orderId),
        paymentService.list({ order_id: orderId }),
      ]);
      setOrder(oData);
      setPayments(pData);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrder();
  }, [orderId]);

  const handleStatusChange = async (newStatus: string) => {
    if (!order) return;
    try {
      const updated = await orderService.update(order.id, { status: newStatus });
      setOrder(updated);
    } catch (err) {
      console.error(err);
    }
  };

  const handleRecordPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!order) return;
    const amt = parseFloat(payAmount);
    if (!amt || amt <= 0) {
      setPayError(language === 'kn' ? 'ಸರಿಯಾದ ಪಾವತಿ ಮೊತ್ತವನ್ನು ನಮೂದಿಸಿ' : 'Please enter a valid payment amount');
      return;
    }
    setSubmittingPay(true);
    setPayError(null);

    try {
      await paymentService.create({
        customer_id: order.customer_id,
        order_id: order.id,
        amount: amt,
        payment_method: payMethod,
        payment_type: amt >= order.remaining_balance ? 'FULL' : 'PARTIAL',
        notes: payNotes || undefined,
      });
      setShowPayModal(false);
      setPayAmount('');
      setPayNotes('');
      loadOrder();
    } catch (err: any) {
      setPayError(err.message || 'Failed to record payment');
    } finally {
      setSubmittingPay(false);
    }
  };

  const openWhatsAppReceipt = () => {
    if (!order) return;
    const itemsSummary = order.items.map((i) => `${i.garment_name} x ${i.quantity}`).join(', ');
    const deliveryStr = order.expected_delivery_date
      ? new Date(order.expected_delivery_date).toLocaleDateString('en-IN')
      : 'As agreed';

    const text = encodeURIComponent(
      `*Stitchly Boutique Receipt*\n` +
      `Order #${order.id}\n` +
      `Customer: ${order.customer_name || 'Client'}\n` +
      `Items: ${itemsSummary}\n` +
      `Total: Rs.${order.total_amount}\n` +
      `Advance Paid: Rs.${order.paid_amount}\n` +
      `Balance Due: Rs.${order.remaining_balance}\n` +
      `Target Delivery Date: ${deliveryStr}\n\n` +
      `Thank you for trusting our boutique!`
    );

    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  const stages = [
    { key: 'NEW', label: t.statusNew },
    { key: 'MEASURED', label: t.statusMeasured },
    { key: 'CUTTING', label: t.statusCutting },
    { key: 'STITCHING', label: t.statusStitching },
    { key: 'FINISHING', label: t.statusFinishing },
    { key: 'READY', label: t.statusReady },
    { key: 'DELIVERED', label: t.statusDelivered },
  ];

  if (loading) {
    return <div className="py-20 text-center text-[#788394] font-bold">{t.loading}</div>;
  }

  if (!order) {
    return <div className="py-20 text-center text-rose-600 font-bold">Order not found</div>;
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-300 max-w-4xl mx-auto">
      
      {/* Top Header Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center space-x-3">
          <Link
            to="/orders"
            className="p-2.5 bg-white rounded-xl border border-[#E5E7EB] text-[#17243A] hover:bg-[#F5F4F0] shadow-xs transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-[#17243A] flex items-center space-x-2">
              <span>{t.orderId} #{order.id}</span>
            </h2>
            <p className="text-xs text-[#788394] font-medium">
              {t.date}: {new Date(order.order_date).toLocaleDateString()}
            </p>
          </div>
        </div>

        {/* Actions Buttons */}
        <div className="flex items-center space-x-2 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setShowReceiptModal(true)}
            className="px-3.5 py-2 bg-[#17243A] hover:bg-[#233653] text-[#E8D9B8] hover:text-white rounded-xl text-xs font-bold shadow-xs flex items-center space-x-1.5 transition-all border border-[#C6A66B]/30"
            title="Print or view formal boutique invoice"
          >
            <Printer className="w-4 h-4 text-[#C6A66B]" />
            <span>Invoice / Bill</span>
          </button>
          <button
            type="button"
            onClick={openWhatsAppReceipt}
            className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-xs flex items-center space-x-1.5 transition-all"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp</span>
          </button>
        </div>
      </div>

      {/* 7-Stage Production Lifecycle Pipeline */}
      <div className="studio-card p-4 sm:p-5 space-y-3">
        <span className="text-xs font-black text-[#788394] uppercase tracking-wider block">
          {t.orderStatus} Workflow (Click to Advance Stage)
        </span>
        <div className="flex space-x-1.5 overflow-x-auto pb-1 scrollbar-none">
          {stages.map((st) => {
            const isActive = order.status === st.key;
            return (
              <button
                key={st.key}
                type="button"
                onClick={() => handleStatusChange(st.key)}
                className={`px-3 py-1.5 rounded-xl text-xs font-black whitespace-nowrap transition-all border ${
                  isActive
                    ? 'bg-[#17243A] text-[#E8D9B8] border-[#C6A66B] shadow-xs'
                    : 'bg-[#F5F4F0] text-[#202B3C] border-[#E5E7EB] hover:bg-slate-200'
                }`}
              >
                {isActive && '✓ '}
                {st.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Customer Information Card */}
      <div className="studio-card p-5 space-y-3">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-[#17243A] text-[#C6A66B] flex items-center justify-center font-black">
              <User className="w-5 h-5 text-[#C6A66B]" />
            </div>
            <div>
              <Link
                to={`/customers/${order.customer_id}`}
                className="font-black text-base text-[#17243A] hover:text-[#C6A66B] hover:underline"
              >
                {order.customer_name || t.customerName}
              </Link>
              <p className="text-xs text-[#788394] font-medium">{t.customerHistory}</p>
            </div>
          </div>

          {order.expected_delivery_date && (
            <div className="text-right">
              <span className="text-[10px] font-bold text-[#788394] block uppercase">{t.deliveryDate}</span>
              <span className="text-sm font-black text-[#17243A]">
                {new Date(order.expected_delivery_date).toLocaleDateString()}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Garment Items Breakdown Table */}
      <div className="studio-card p-5 space-y-3">
        <h3 className="font-black text-xs text-[#17243A] uppercase tracking-wider flex items-center space-x-2">
          <Scissors className="w-4 h-4 text-[#C6A66B]" />
          <span>{t.garments} ({order.items.length} items)</span>
        </h3>

        <div className="divide-y divide-[#E5E7EB]">
          {order.items.map((it, idx) => (
            <div key={idx} className="py-3 flex justify-between items-start">
              <div className="space-y-1">
                <p className="font-black text-sm text-[#17243A]">
                  {it.garment_name} <span className="text-[#788394] font-bold">x {it.quantity}</span>
                </p>
                {it.design_ref && (
                  <p className="text-xs text-[#C6A66B] font-semibold flex items-center space-x-1">
                    <Palette className="w-3.5 h-3.5 text-[#C6A66B]" />
                    <span>{t.designReference}: {it.design_ref}</span>
                  </p>
                )}
                {it.fabric_ref && (
                  <p className="text-xs text-[#788394] font-medium flex items-center space-x-1">
                    <Layers className="w-3.5 h-3.5 text-slate-500" />
                    <span>Fabric: {it.fabric_ref}</span>
                  </p>
                )}
                {it.notes && (
                  <p className="text-xs text-slate-500 italic">
                    Notes: {it.notes}
                  </p>
                )}
              </div>
              <div className="text-right">
                <span className="font-mono text-sm font-black text-[#17243A]">
                  ₹{it.line_total}
                </span>
                <span className="block text-[10px] text-[#788394]">
                  @ ₹{it.unit_price} each
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Payment Summary & Recording */}
      <div className="studio-card p-5 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-[#E5E7EB]">
          <h3 className="font-black text-xs text-[#17243A] uppercase tracking-wider flex items-center space-x-1.5">
            <IndianRupee className="w-4 h-4 text-[#C6A66B]" />
            <span>Financials & Payments History</span>
          </h3>

          {order.remaining_balance > 0 && (
            <button
              type="button"
              onClick={() => {
                setPayAmount(String(order.remaining_balance));
                setShowPayModal(true);
              }}
              className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-xs transition-all flex items-center space-x-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Record Payment</span>
            </button>
          )}
        </div>

        {/* Totals Grid */}
        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="p-3 bg-[#F5F4F0] rounded-xl border border-[#E5E7EB]">
            <span className="text-[10px] font-bold text-[#788394] uppercase tracking-wider block">Total Booked</span>
            <span className="text-lg font-black text-[#17243A] mt-0.5 block">₹{order.total_amount}</span>
          </div>

          <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200">
            <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider block">Paid to Date</span>
            <span className="text-lg font-black text-emerald-800 mt-0.5 block">₹{order.paid_amount}</span>
          </div>

          <div className="p-3 bg-amber-50 rounded-xl border border-amber-200">
            <span className="text-[10px] font-bold text-amber-900 uppercase tracking-wider block">Remaining Due</span>
            <span className={`text-lg font-black mt-0.5 block ${order.remaining_balance > 0 ? 'text-[#C6A66B]' : 'text-emerald-800'}`}>
              ₹{order.remaining_balance}
            </span>
          </div>
        </div>

        {/* Payment Transactions Log */}
        {payments.length > 0 && (
          <div className="space-y-2 pt-2">
            <span className="text-[10px] font-bold text-[#788394] uppercase tracking-wider block">
              Payment Receipts Log ({payments.length})
            </span>
            <div className="divide-y divide-[#E5E7EB] border border-[#E5E7EB] rounded-xl overflow-hidden">
              {payments.map((p) => (
                <div key={p.id} className="p-3 flex items-center justify-between text-xs bg-[#F5F4F0]">
                  <div>
                    <span className="font-bold text-[#17243A]">
                      ₹{p.amount} ({p.payment_method})
                    </span>
                    <span className="text-[10px] text-[#788394] ml-2 font-medium">
                      {new Date(p.payment_date).toLocaleDateString()}
                    </span>
                    {p.notes && <span className="block text-[10px] text-slate-500 italic mt-0.5">{p.notes}</span>}
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                    {p.payment_type}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Payment Recording Modal */}
      {showPayModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs">
          <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-[#E5E7EB] overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-[#E5E7EB] bg-[#F5F4F0]">
              <span className="font-black text-sm text-[#17243A]">Record Payment for Order #{order.id}</span>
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
                  max={order.remaining_balance}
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
                  placeholder="e.g. Final settlement on trial"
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

      {/* Printable / Shareable Boutique Receipt Modal */}
      {showReceiptModal && (
        <ReceiptModal
          isOpen={showReceiptModal}
          onClose={() => setShowReceiptModal(false)}
          order={order}
        />
      )}

    </div>
  );
};
