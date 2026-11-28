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
  ExternalLink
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
        payment_type: 'PARTIAL',
        notes: payNotes || undefined,
      });
      setShowPayModal(false);
      setPayAmount('');
      setPayNotes('');
      loadData();
    } catch (err: any) {
      setPayError(err.message || 'ಪಾವತಿ ದಾಖಲಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ');
    } finally {
      setSubmittingPay(false);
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

  if (loading) {
    return <div className="py-12 text-center text-slate-400 font-bold">{t.loading}</div>;
  }

  if (!customer) {
    return <div className="py-12 text-center text-rose-500 font-bold">{t.noCustomersFound}</div>;
  }

  return (
    <div className="space-y-5 animate-fadeIn max-w-3xl mx-auto">
      
      {/* Back Button and Title Header */}
      <div className="flex items-center space-x-3">
        <Link
          to="/customers"
          className="p-2.5 bg-white rounded-2xl border border-[#DDD0FF] text-[#29213D] hover:bg-[#F7F4FF] shadow-sm transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div className="min-w-0">
          <h2 className="text-xl sm:text-2xl font-black text-[#29213D] truncate">{customer.name}</h2>
          <div className="flex items-center space-x-3 text-xs text-slate-500 font-semibold mt-0.5 flex-wrap">
            {customer.phone && (
              <span className="flex items-center space-x-1">
                <Phone className="w-3.5 h-3.5 text-[#7653C9]" />
                <span>{customer.phone}</span>
              </span>
            )}
            {customer.address && (
              <span className="flex items-center space-x-1">
                <MapPin className="w-3.5 h-3.5 text-[#7653C9]" />
                <span>{customer.address}</span>
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Financial Overview Card */}
      <div className="royal-card p-5 shadow-royal space-y-4">
        <div className="grid grid-cols-3 gap-2 text-center divide-x divide-[#DDD0FF]/60">
          <div>
            <span className="text-[10px] sm:text-[11px] font-black text-slate-400 uppercase tracking-wider">
              {language === 'kn' ? 'ಒಟ್ಟು ವ್ಯಾಪಾರ' : language === 'hi' ? 'कुल व्यवसाय' : 'Total Value'}
            </span>
            <p className="text-lg sm:text-2xl font-black text-[#29213D] mt-1">₹{customer.total_order_value}</p>
          </div>
          <div>
            <span className="text-[10px] sm:text-[11px] font-black text-slate-400 uppercase tracking-wider">
              {t.advancePaid}
            </span>
            <p className="text-lg sm:text-2xl font-black text-emerald-600 mt-1">₹{customer.total_paid}</p>
          </div>
          <div>
            <span className="text-[10px] sm:text-[11px] font-black text-slate-400 uppercase tracking-wider">
              {t.balanceDue}
            </span>
            <p className={`text-lg sm:text-2xl font-black mt-1 ${customer.outstanding_balance > 0 ? 'text-rose-600' : 'text-[#29213D]'}`}>
              ₹{customer.outstanding_balance}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-2 pt-2 border-t border-[#DDD0FF]/50">
          <button
            onClick={() => setShowPayModal(true)}
            className="flex-1 py-2.5 sm:py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl font-black text-xs sm:text-sm shadow-sm flex items-center justify-center space-x-1.5 transition-all active:scale-95"
          >
            <IndianRupee className="w-4 h-4" />
            <span>{language === 'kn' ? 'ಪಾವತಿ ದಾಖಲಿಸಿ' : language === 'hi' ? 'भुगतान जोड़ें' : 'Log Payment'}</span>
          </button>
          <Link
            to={`/orders/new?customer_id=${customer.id}`}
            className="flex-1 py-2.5 sm:py-3 bg-[#7653C9] hover:bg-[#603FA8] text-white rounded-2xl font-black text-xs sm:text-sm shadow-royal flex items-center justify-center space-x-1.5 transition-all active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>{t.createNewOrder}</span>
          </Link>
        </div>
      </div>

      {/* Customer Measurements Profile Section */}
      <div className="royal-card p-5 shadow-royal space-y-3.5">
        <div className="flex items-center justify-between border-b border-[#DDD0FF]/50 pb-3">
          <h3 className="font-black text-base text-[#29213D] flex items-center space-x-2">
            <Ruler className="w-5 h-5 text-[#7653C9]" />
            <span>{t.measurementsTitle} ({measurements.length})</span>
          </h3>
          <button
            type="button"
            onClick={() => {
              setActiveMeasurement(null);
              setShowMeasModal(true);
            }}
            className="px-3 py-1.5 rounded-xl bg-[#7653C9] hover:bg-[#603FA8] text-white text-xs font-bold shadow-sm transition-all flex items-center space-x-1"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{t.newMeasurement}</span>
          </button>
        </div>

        {measurements.length === 0 ? (
          <p className="text-xs sm:text-sm text-slate-400 py-3 text-center font-medium">
            {language === 'kn' ? 'ಯಾವುದೇ ಅಳತೆಗಳು ದಾಖಲಾಗಿಲ್ಲ. ಮೇಲೆ ಹೊಸ ಅಳತೆ ಸೇರಿಸಿ.' : language === 'hi' ? 'कोई नाप सुरक्षित नहीं है।' : 'No measurements recorded. Tap Add Measurement above.'}
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {measurements.map((m) => {
              let parsedValues: Record<string, any> = {};
              try {
                parsedValues = JSON.parse(m.measurements_data);
              } catch {}

              return (
                <div
                  key={m.id}
                  className="p-3.5 rounded-2xl bg-[#F7F4FF] border border-[#DDD0FF] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex justify-between items-start">
                      <span className="font-black text-sm text-[#7653C9] uppercase">
                        {m.garment_type} {m.title ? `— ${m.title}` : ''}
                      </span>
                      <span className="text-[10px] font-bold text-slate-500 bg-white px-2 py-0.5 rounded-full border border-[#DDD0FF]">
                        {m.unit}
                      </span>
                    </div>

                    {/* Preview key dimensions */}
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {Object.entries(parsedValues).slice(0, 5).map(([k, v]) => (
                        <span key={k} className="text-[11px] font-bold bg-white px-2 py-0.5 rounded-lg border border-[#DDD0FF]/80 text-[#29213D]">
                          {k}: {String(v)}
                        </span>
                      ))}
                    </div>

                    {m.notes && (
                      <p className="text-[11px] text-slate-600 font-medium mt-2 italic">
                        "{m.notes}"
                      </p>
                    )}
                  </div>

                  <div className="flex justify-between items-center mt-3 pt-2 border-t border-[#DDD0FF]/40">
                    <span className="text-[10px] text-slate-400">
                      {new Date(m.created_at).toLocaleDateString(language === 'kn' ? 'kn-IN' : 'en-IN')}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveMeasurement(m);
                        setShowMeasModal(true);
                      }}
                      className="text-xs font-bold text-[#7653C9] hover:underline"
                    >
                      {t.edit}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Order History */}
      <div className="space-y-3">
        <h3 className="font-black text-base sm:text-lg text-[#29213D] flex items-center space-x-2">
          <ShoppingBag className="w-5 h-5 text-[#7653C9]" />
          <span>{language === 'kn' ? 'ಆರ್ಡರ್‌ಗಳ ಇತಿಹಾಸ' : language === 'hi' ? 'ऑर्डर इतिहास' : 'Order History'} ({orders.length})</span>
        </h3>

        {orders.length === 0 ? (
          <div className="royal-card p-6 text-center text-sm text-slate-400 font-medium">
            {language === 'kn' ? 'ಯಾವುದೇ ಆರ್ಡರ್‌ಗಳು ಇಲ್ಲ' : language === 'hi' ? 'कोई ऑर्डर दर्ज नहीं' : 'No client orders found'}
          </div>
        ) : (
          <div className="space-y-2.5">
            {orders.map((o) => {
              const badge = getStatusBadge(o.status);
              return (
                <Link
                  key={o.id}
                  to={`/orders/${o.id}`}
                  className="block royal-card p-4 hover:border-[#7653C9]/40 shadow-sm transition-all"
                >
                  <div className="flex justify-between items-start">
                    <div className="min-w-0 pr-2">
                      <p className="font-black text-sm sm:text-base text-[#29213D] truncate">
                        {o.items.map((it) => `${it.garment_name} (${it.quantity})`).join(', ') || t.garments}
                      </p>
                      <p className="text-xs text-slate-500 font-medium mt-0.5 truncate">
                        {t.date}: {new Date(o.order_date).toLocaleDateString(language === 'kn' ? 'kn-IN' : 'en-IN')}
                        {o.expected_delivery_date ? ` • ${t.deliveryDate}: ${new Date(o.expected_delivery_date).toLocaleDateString(language === 'kn' ? 'kn-IN' : 'en-IN')}` : ''}
                      </p>
                    </div>
                    <span className={`text-[10px] sm:text-xs font-black px-2.5 py-0.5 rounded-full border flex-shrink-0 ${badge.bg}`}>
                      {badge.label}
                    </span>
                  </div>

                  <div className="flex justify-between items-center mt-3 pt-2.5 border-t border-[#DDD0FF]/40 text-xs">
                    <span className="font-semibold text-slate-700">
                      {t.totalAmount}: <strong className="font-black text-[#29213D]">₹{o.total_amount}</strong> | {t.advancePaid}:{' '}
                      <span className="text-emerald-700 font-bold">₹{o.paid_amount}</span>
                    </span>
                    <span className={`font-black text-sm ${o.remaining_balance > 0 ? 'text-rose-600' : 'text-emerald-700'}`}>
                      {t.balanceDue}: ₹{o.remaining_balance}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>

      {/* Payment History */}
      <div className="space-y-3">
        <h3 className="font-black text-base sm:text-lg text-[#29213D] flex items-center space-x-2">
          <Receipt className="w-5 h-5 text-emerald-600" />
          <span>{language === 'kn' ? 'ಪಾವತಿಗಳ ಇತಿಹಾಸ' : language === 'hi' ? 'भुगतान इतिहास' : 'Payment History'} ({payments.length})</span>
        </h3>

        {payments.length === 0 ? (
          <div className="royal-card p-6 text-center text-sm text-slate-400 font-medium">
            {language === 'kn' ? 'ಯಾವುದೇ ಪಾವತಿ ದಾಖಲಾಗಿಲ್ಲ' : language === 'hi' ? 'कोई भुगतान दर्ज नहीं' : 'No payments recorded'}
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
                <div className="text-right">
                  <span className="font-black text-base sm:text-lg text-emerald-600">+₹{p.amount}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Payment Modal */}
      {showPayModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#29213D]/60 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-md bg-white rounded-3xl shadow-royal-lg p-6 border border-emerald-200 space-y-4">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="text-base sm:text-lg font-black text-[#29213D] flex items-center space-x-2">
                <IndianRupee className="w-5 h-5 text-emerald-600" />
                <span>{language === 'kn' ? 'ಪಾವತಿ ದಾಖಲಿಸಿ' : language === 'hi' ? 'भुगतान दर्ज करें' : 'Record Payment'} ({customer.name})</span>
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

            <form onSubmit={handleRecordPayment} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {language === 'kn' ? 'ಸ್ವೀಕರಿಸಿದ ಮೊತ್ತ (₹)' : language === 'hi' ? 'प्राप्त राशि (₹)' : 'Amount Received (₹)'}
                </label>
                <input
                  type="number"
                  step="1"
                  required
                  value={payAmount}
                  onChange={(e) => setPayAmount(e.target.value)}
                  placeholder="500"
                  className="w-full px-3 py-2 bg-[#F7F4FF] border border-[#DDD0FF] rounded-xl text-base font-bold text-[#29213D] focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {language === 'kn' ? 'ಪಾವತಿ ವಿಧಾನ' : language === 'hi' ? 'भुगतान विधि' : 'Payment Method'}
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
                  {language === 'kn' ? 'ವಿವರಣೆ / ಟಿಪ್ಪಣಿ' : language === 'hi' ? 'टिप्पणी' : 'Notes (Optional)'}
                </label>
                <input
                  type="text"
                  value={payNotes}
                  onChange={(e) => setPayNotes(e.target.value)}
                  placeholder="e.g. PhonePe GPay / Cash counter"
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

      {/* Measurement Modal */}
      <MeasurementModal
        isOpen={showMeasModal}
        onClose={() => setShowMeasModal(false)}
        customerId={customer.id}
        customerName={customer.name}
        initialMeasurement={activeMeasurement}
        onSaved={() => loadData()}
      />

    </div>
  );
};
