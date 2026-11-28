import React from 'react';
import { X, Printer, MessageCircle, Scissors, CheckCircle2 } from 'lucide-react';
import { Order } from '../types';
import { useTranslation } from '../i18n/LanguageContext';
import { authService } from '../services/auth';

interface ReceiptModalProps {
  isOpen: boolean;
  onClose: () => void;
  order: Order;
}

export const ReceiptModal: React.FC<ReceiptModalProps> = ({ isOpen, onClose, order }) => {
  const { t, language } = useTranslation();
  const currentUser = authService.getCurrentUser();

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleSendWhatsApp = () => {
    const itemsSummary = order.items.map((i) => `${i.garment_name} x ${i.quantity}`).join(', ');
    const deliveryStr = order.expected_delivery_date
      ? new Date(order.expected_delivery_date).toLocaleDateString('en-IN')
      : 'As agreed';

    const text = encodeURIComponent(
      `*${currentUser?.shop_name || 'Stitchly Designer Studio'} — Invoice / Receipt*\n` +
      `---------------------------------\n` +
      `Order #: ${order.id}\n` +
      `Date: ${new Date(order.order_date).toLocaleDateString('en-IN')}\n` +
      `Client: ${order.customer_name || 'Customer'}\n` +
      `Garments: ${itemsSummary}\n` +
      `Total Value: Rs. ${order.total_amount}\n` +
      `Advance Paid: Rs. ${order.paid_amount}\n` +
      `Balance Remaining: Rs. ${order.remaining_balance}\n` +
      `Target Delivery: ${deliveryStr}\n` +
      `---------------------------------\n` +
      `Thank you for patronizing our boutique!`
    );

    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#29213D]/60 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-royal-lg border border-[#DDD0FF] max-h-[92vh] flex flex-col my-auto overflow-hidden">
        
        {/* Top actions bar */}
        <div className="flex items-center justify-between p-4 border-b border-[#DDD0FF]/60 bg-[#F7F4FF]">
          <span className="text-xs font-black text-[#7653C9] uppercase">
            Boutique Invoice / Receipt #{order.id}
          </span>
          <div className="flex items-center space-x-2">
            <button
              type="button"
              onClick={handlePrint}
              className="p-1.5 rounded-xl hover:bg-slate-200 text-slate-700 transition-colors"
              title="Print Receipt"
            >
              <Printer className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-xl hover:bg-slate-200 text-slate-500 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Invoice Body */}
        <div id="printable-receipt" className="p-6 overflow-y-auto space-y-4 bg-white text-[#29213D]">
          
          {/* Studio Header */}
          <div className="text-center pb-4 border-b border-dashed border-[#DDD0FF]">
            <div className="w-12 h-12 rounded-2xl bg-[#7653C9] text-white flex items-center justify-center mx-auto mb-2 text-xl shadow-sm">
              ✂️
            </div>
            <h2 className="text-lg font-black text-[#29213D]">
              {currentUser?.shop_name || 'Stitchly Designer Studio'}
            </h2>
            <p className="text-xs text-slate-500 font-medium">
              Bespoke Tailoring & Haute Couture • Phone: {currentUser?.phone || '+91 98765 43210'}
            </p>
          </div>

          {/* Metadata Row */}
          <div className="grid grid-cols-2 gap-2 text-xs py-2 border-b border-slate-100">
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">{t.customerName}</span>
              <span className="font-extrabold text-sm text-[#29213D]">{order.customer_name || 'Client'}</span>
            </div>
            <div className="text-right">
              <span className="text-slate-400 block text-[10px] uppercase font-bold">{t.orderId}</span>
              <span className="font-extrabold text-sm text-[#7653C9]">#{order.id}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">{t.date}</span>
              <span className="font-semibold text-xs">{new Date(order.order_date).toLocaleDateString('en-IN')}</span>
            </div>
            <div className="text-right">
              <span className="text-slate-400 block text-[10px] uppercase font-bold">{t.deliveryDate}</span>
              <span className="font-semibold text-xs text-[#7653C9]">
                {order.expected_delivery_date ? new Date(order.expected_delivery_date).toLocaleDateString('en-IN') : 'As agreed'}
              </span>
            </div>
          </div>

          {/* Garments Table */}
          <div className="space-y-2 pt-2">
            <span className="text-[11px] font-black uppercase text-slate-400 block">
              {t.garments}
            </span>
            <div className="divide-y divide-slate-100 text-xs">
              {order.items.map((it, idx) => (
                <div key={idx} className="py-2 flex justify-between items-center">
                  <div>
                    <span className="font-bold text-[#29213D]">{it.garment_name}</span>
                    <span className="text-slate-400 ml-1.5 font-semibold">x {it.quantity}</span>
                    {it.design_ref && <p className="text-[10px] text-slate-500 font-medium">Ref: {it.design_ref}</p>}
                  </div>
                  <span className="font-black text-sm text-[#29213D]">₹{it.line_total}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Financials Summary */}
          <div className="pt-3 border-t-2 border-slate-900 space-y-1.5 text-xs">
            <div className="flex justify-between font-bold text-slate-600">
              <span>{t.totalAmount}:</span>
              <span>₹{order.total_amount}</span>
            </div>
            <div className="flex justify-between font-bold text-emerald-700">
              <span>{t.advancePaid}:</span>
              <span>₹{order.paid_amount}</span>
            </div>
            <div className="flex justify-between text-base font-black pt-1 border-t border-slate-200 text-[#29213D]">
              <span>{t.balanceDue}:</span>
              <span className={order.remaining_balance > 0 ? 'text-rose-600' : 'text-emerald-700'}>
                ₹{order.remaining_balance}
              </span>
            </div>
          </div>

          {/* Terms Footer */}
          <div className="pt-4 text-center text-[10px] text-slate-400 border-t border-dashed border-[#DDD0FF] space-y-1">
            <p>Please bring this receipt or WhatsApp confirmation during garment trial / pickup.</p>
            <p className="font-semibold text-[#7653C9]">Thank you for your patronage!</p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-[#F7F4FF] border-t border-[#DDD0FF]/60 flex space-x-2">
          <button
            type="button"
            onClick={handlePrint}
            className="flex-1 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-white transition-colors flex items-center justify-center space-x-1.5"
          >
            <Printer className="w-4 h-4 text-slate-600" />
            <span>Print Receipt</span>
          </button>
          <button
            type="button"
            onClick={handleSendWhatsApp}
            className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black shadow-sm transition-all flex items-center justify-center space-x-1.5 active:scale-98"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Send to WhatsApp</span>
          </button>
        </div>

      </div>
    </div>
  );
};
