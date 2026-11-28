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
  Printer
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
      setPayError(err.message || 'ಪಾವತಿ ದಾಖಲಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ');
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
      `Ready / Delivery Date: ${deliveryStr}\n\n` +
      `Thank you for trusting our boutique!`
    );

    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  const stages = [
    { key: 'NEW', label: t.statusNew },
    { key: 'MEASURED', label: t.statusMeasured },
    { key: 'CUTTING', label: t.statusCutting },
    { key: 'STITCHING', label: t.statusStitching },
    { key: 'READY', label: t.statusReady },
    { key: 'DELIVERED', label: t.statusDelivered },
  ];

  if (loading) {
    return <div className="py-12 text-center text-slate-400 font-bold">{t.loading}</div>;
  }

  if (!order) {
    return <div className="py-12 text-center text-rose-500 font-bold">{t.noCustomersFound}</div>;
  }

  return (
    <div className="space-y-5 animate-fadeIn max-w-3xl mx-auto">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Link
            to="/orders"
            className="p-2.5 bg-white rounded-2xl border border-[#DDD0FF] text-[#29213D] hover:bg-[#F7F4FF] shadow-sm transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-[#29213D] flex items-center space-x-2">
              <span>{t.orderId} #{order.id}</span>
            </h2>
            <p className="text-xs text-slate-500 font-semibold">
              {t.date}: {new Date(order.order_date).toLocaleDateString(language === 'kn' ? 'kn-IN' : 'en-IN')}
            </p>
          </div>
        </div>

        {/* Actions Buttons */}
        <div className="flex items-center space-x-2">
          <button
            type="button"
            onClick={() => setShowReceiptModal(true)}
            className="px-3.5 py-2 bg-[#7653C9] hover:bg-[#603eb0] text-white rounded-xl text-xs font-bold shadow-sm flex items-center space-x-1.5 transition-all"
            title="Print or view formal boutique invoice"
          >
            <Printer className="w-4 h-4" />
            <span className="hidden sm:inline">{language === 'kn' ? 'ರಸೀದಿ / ಬಿಲ್' : language === 'hi' ? 'रसीद / बिल' : 'Invoice / Bill'}</span>
            <span className="sm:hidden">{language === 'kn' ? 'ರಸೀದಿ' : 'Bill'}</span>
          </button>
          <button
            type="button"
            onClick={openWhatsAppReceipt}
            className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-sm flex items-center space-x-1.5 transition-all"
          >
            <MessageCircle className="w-4 h-4" />
            <span className="hidden sm:inline">{t.whatsappMessage}</span>
            <span className="sm:hidden">WhatsApp</span>
          </button>
        </div>
      </div>

      {/* Production Lifecycle Stages Progress */}
      <div className="royal-card p-4 sm:p-5 shadow-royal space-y-3">
        <span className="text-xs font-black text-slate-500 uppercase tracking-wider block">
          {t.orderStatus}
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
                    ? 'bg-[#7653C9] text-white border-[#7653C9] shadow-royal'
                    : 'bg-[#F7F4FF] text-slate-600 border-[#DDD0FF] hover:bg-[#DDD0FF]/40'
                }`}
              >
                {isActive && '✓ '}
                {st.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Customer Info Card */}
      <div className="royal-card p-5 shadow-royal space-y-3">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-[#7653C9]/10 text-[#7653C9] flex items-center justify-center font-black">
              <User className="w-5 h-5" />
            </div>
            <div>
              <Link
                to={`/customers/${order.customer_id}`}
                className="font-black text-base text-[#29213D] hover:text-[#7653C9] underline"
              >
                {order.customer_name || t.customerName}
              </Link>
              <p className="text-xs text-slate-500 font-semibold">{t.customerHistory}</p>
            </div>
          </div>

          {order.expected_delivery_date && (
            <div className="text-right">
              <span className="text-[11px] font-bold text-slate-400 block">{t.deliveryDate}</span>
              <span className="text-sm font-black text-[#7653C9]">
                {new Date(order.expected_delivery_date).toLocaleDateString(language === 'kn' ? 'kn-IN' : 'en-IN')}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Garment Items Table */}
      <div className="royal-card p-5 shadow-royal space-y-3">
        <h3 className="font-black text-sm text-[#29213D] uppercase tracking-wider flex items-center space-x-2">
          <Scissors className="w-4 h-4 text-[#7653C9]" />
          <span>{t.garments} ({order.items.length})</span>
        </h3>

        <div className="divide-y divide-[#DDD0FF]/40">
          {order.items.map((it, idx) => (
            <div key={idx} className="py-2.5 flex justify-between items-start">
              <div>
                <p className="font-extrabold text-sm text-[#29213D]">
                  {it.garment_name} <span className="text-slate-400 font-bold">x {it.quantity}</span>
                </p>
                {it.design_ref && (
                  <p className="text-xs text-[#7653C9] font-medium mt-0.5">
                    {t.designReference}: {it.design_ref}
                  </p>
                )}
                {it.fabric_ref && (
                  <p className="text-xs text-slate-500 font-medium">
                    {t.fabricDetails}: {it.fabric_ref}
                  </p>
                )}
              </div>
              <span className="font-black text-sm text-[#29213D]">
                ₹{it.line_total}
              </span>
            </div>
          ))}
        </div>

        {order.notes && (
          <div className="mt-3 p-3 bg-[#F7F4FF] rounded-2xl border border-[#DDD0FF] text-xs text-slate-700">
            <span className="font-bold text-[#7653C9] block mb-0.5">{t.specialInstructions}:</span>
            <p className="whitespace-pre-wrap">{order.notes}</p>
          </div>
        )}
      </div>

      {/* Financials & Balance Card */}
      <div className="royal-card p-5 shadow-royal space-y-3">
        <div className="grid grid-cols-3 gap-2 text-center divide-x divide-[#DDD0FF]/60">
          <div>
            <span className="text-[11px] font-black text-slate-400 uppercase tracking-wider">{t.totalAmount}</span>
            <p className="text-lg sm:text-2xl font-black text-[#29213D] mt-1">₹{order.total_amount}</p>
          </div>
          <div>
            <span className="text-[11px] font-black text-slate-400 uppercase tracking-wider">{t.advancePaid}</span>
            <p className="text-lg sm:text-2xl font-black text-emerald-600 mt-1">₹{order.paid_amount}</p>
          </div>
          <div>
            <span className="text-[11px] font-black text-slate-400 uppercase tracking-wider">{t.balanceDue}</span>
            <p className={`text-lg sm:text-2xl font-black mt-1 ${order.remaining_balance > 0 ? 'text-rose-600' : 'text-emerald-700'}`}>
              ₹{order.remaining_balance}
            </p>
          </div>
        </div>

        {order.remaining_balance > 0 && (
          <div className="pt-2 border-t border-[#DDD0FF]/40">
            <button
              onClick={() => setShowPayModal(true)}
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl font-black text-xs sm:text-sm shadow-sm flex items-center justify-center space-x-1.5 transition-all active:scale-98"
            >
              <IndianRupee className="w-4 h-4" />
              <span>{language === 'kn' ? 'ಬಾಕಿ ಹಣ ಪಾವತಿ ಸ್ವೀಕರಿಸಿ' : language === 'hi' ? 'बकाया भुगतान दर्ज करें' : 'Record Balance Payment'} (₹{order.remaining_balance})</span>
            </button>
          </div>
        )}
      </div>

      {/* Payment History for this Order */}
      <div className="space-y-3">
        <h3 className="font-black text-base text-[#29213D]">
          {language === 'kn' ? 'ಪಾವತಿಗಳ ಇತಿಹಾಸ' : language === 'hi' ? 'भुगतान इतिहास' : 'Payment Receipts'} ({payments.length})
        </h3>
        {payments.length === 0 ? (
          <div className="royal-card p-5 text-center text-xs text-slate-400 font-medium">
            {language === 'kn' ? 'ಯಾವುದೇ ಪಾವತಿ ದಾಖಲಾಗಿಲ್ಲ' : 'No payment records for this order'}
          </div>
        ) : (
          <div className="space-y-2">
            {payments.map((p) => (
              <div
                key={p.id}
                className="royal-card p-3.5 flex justify-between items-center shadow-sm"
              >
                <div>
                  <p className="font-bold text-xs sm:text-sm text-[#29213D]">
                    {p.payment_method}
                  </p>
                  <p className="text-[11px] text-slate-500 font-medium">
                    {new Date(p.payment_date).toLocaleDateString(language === 'kn' ? 'kn-IN' : 'en-IN')} • {p.notes || p.payment_type}
                  </p>
                </div>
                <span className="font-black text-base text-emerald-600">+₹{p.amount}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Payment Modal */}
      {showPayModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#29213D]/60 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-md bg-white rounded-3xl shadow-royal-lg p-6 border border-emerald-200 space-y-4">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="text-base sm:text-lg font-black text-[#29213D] flex items-center space-x-2">
                <IndianRupee className="w-5 h-5 text-emerald-600" />
                <span>{language === 'kn' ? 'ಪಾವತಿ ದಾಖಲಿಸಿ' : 'Record Payment'}</span>
              </h3>
              <button onClick={() => setShowPayModal(false)} className="p-1 rounded-full hover:bg-slate-100">
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>

            {payError && (
              <div className="p-3 bg-red-50 text-red-700 text-xs rounded-xl font-medium border border-red-200">
                {payError}
              </div>
            )}

            <form onSubmit={handleRecordPayment} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {language === 'kn' ? 'ಪಾವತಿ ಮೊತ್ತ (₹)' : 'Payment Amount (₹)'}
                </label>
                <input
                  type="number"
                  step="1"
                  required
                  value={payAmount}
                  onChange={(e) => setPayAmount(e.target.value)}
                  placeholder={String(order.remaining_balance)}
                  className="w-full px-3 py-2 bg-[#F7F4FF] border border-[#DDD0FF] rounded-xl text-base font-bold text-[#29213D] focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {language === 'kn' ? 'ಪಾವತಿ ವಿಧಾನ' : 'Payment Method'}
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['CASH', 'UPI', 'OTHER'] as const).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPayMethod(method)}
                      className={`py-2 text-xs font-bold rounded-xl border transition-all ${
                        payMethod === method
                          ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                          : 'bg-[#F7F4FF] text-slate-600 border-[#DDD0FF]'
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {language === 'kn' ? 'ಟಿಪ್ಪಣಿ' : 'Notes'}
                </label>
                <input
                  type="text"
                  value={payNotes}
                  onChange={(e) => setPayNotes(e.target.value)}
                  placeholder="Final settlement"
                  className="w-full px-3 py-2 bg-[#F7F4FF] border border-[#DDD0FF] rounded-xl text-xs font-medium text-[#29213D] focus:ring-2 focus:ring-emerald-500"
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
                  className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black shadow-sm transition-all"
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
