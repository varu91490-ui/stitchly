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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-[#E5E7EB] max-h-[92vh] flex flex-col my-auto overflow-hidden">
        
        {/* Top actions bar */}
        <div className="flex items-center justify-between p-4 border-b border-[#E5E7EB] bg-[#F5F4F0]">
          <span className="text-xs font-black text-[#17243A] uppercase tracking-wide">
            Boutique Invoice / Receipt #{order.id}
          </span>
          <div className="flex items-center space-x-2">
            <button
              type="button"
              onClick={handlePrint}
              className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-700 transition-colors"
              title="Print Receipt"
            >
              <Printer className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-500 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Invoice Body */}
        <div id="printable-receipt" className="p-6 overflow-y-auto space-y-4 bg-white text-[#202B3C]">
          
          {/* Studio Header */}
          <div className="text-center pb-4 border-b border-dashed border-[#E5E7EB]">
            <div className="w-11 h-11 rounded-xl bg-[#17243A] text-[#C6A66B] flex items-center justify-center mx-auto mb-2 text-xl shadow-xs border border-[#C6A66B]/30">
              ✂️
            </div>
            <h2 className="text-lg font-black text-[#17243A]">
              {currentUser?.shop_name || 'Stitchly Designer Studio'}
            </h2>
            <p className="text-xs text-[#788394] font-medium">
              Bespoke Tailoring & Haute Couture • Phone: {currentUser?.phone || '+91 98765 43210'}
            </p>
          </div>

          {/* Metadata Row */}
          <div className="grid grid-cols-2 gap-2 text-xs py-2 border-b border-slate-100">
            <div>
              <span className="text-[#788394] block text-[10px] uppercase font-bold">{t.customerName}</span>
              <span className="font-extrabold text-sm text-[#17243A]">{order.customer_name || 'Client'}</span>
            </div>
            <div className="text-right">
              <span className="text-[#788394] block text-[10px] uppercase font-bold">{t.orderId}</span>
              <span className="font-extrabold text-sm text-[#C6A66B]">#{order.id}</span>
            </div>
            <div>
              <span className="text-[#788394] block text-[10px] uppercase font-bold">{t.date}</span>
              <span className="font-medium">{new Date(order.order_date).toLocaleDateString()}</span>
            </div>
            <div className="text-right">
              <span className="text-[#788394] block text-[10px] uppercase font-bold">{t.deliveryDate}</span>
              <span className="font-bold text-[#17243A]">
                {order.expected_delivery_date
                  ? new Date(order.expected_delivery_date).toLocaleDateString()
                  : 'As agreed'}
              </span>
            </div>
          </div>

          {/* Garments Table */}
          <div className="space-y-2">
            <span className="text-[10px] font-black uppercase tracking-wider text-[#788394] block">
              Ordered Garments & Trims
            </span>
            <div className="divide-y divide-slate-100 border border-slate-100 rounded-xl overflow-hidden">
              {order.items.map((it, idx) => (
                <div key={idx} className="p-2.5 flex items-center justify-between text-xs bg-slate-50/50">
                  <div>
                    <span className="font-bold text-[#17243A]">
                      {it.garment_name} x {it.quantity}
                    </span>
                    {it.design_ref && (
                      <span className="block text-[10px] text-[#C6A66B] font-semibold">
                        Design: {it.design_ref}
                      </span>
                    )}
                    {it.fabric_ref && (
                      <span className="block text-[10px] text-[#788394]">
                        Fabric: {it.fabric_ref}
                      </span>
                    )}
                  </div>
                  <span className="font-mono font-bold text-[#17243A]">
                    ₹{it.line_total}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Totals & Balances */}
          <div className="space-y-1.5 pt-2 border-t border-slate-100 text-xs">
            <div className="flex justify-between">
              <span className="text-[#788394]">{t.totalAmount}:</span>
              <span className="font-bold text-[#17243A]">₹{order.total_amount}</span>
            </div>
            <div className="flex justify-between text-emerald-700">
              <span>{t.advancePaid}:</span>
              <span className="font-bold">₹{order.paid_amount}</span>
            </div>
            <div className="flex justify-between text-sm font-black text-[#17243A] pt-1 border-t border-dashed border-slate-200">
              <span>{t.balanceDue}:</span>
              <span className={order.remaining_balance > 0 ? 'text-[#C6A66B]' : 'text-emerald-700'}>
                ₹{order.remaining_balance}
              </span>
            </div>
          </div>

          {/* Footer note */}
          <p className="text-[10px] text-center text-[#788394] pt-2 italic">
            Thank you for trusting our boutique with your custom tailoring!
          </p>

        </div>

        {/* Modal Bottom Actions */}
        <div className="flex items-center justify-between p-4 border-t border-[#E5E7EB] bg-[#F5F4F0] space-x-2">
          <button
            type="button"
            onClick={handlePrint}
            className="flex-1 py-2.5 bg-[#17243A] hover:bg-[#233653] text-[#E8D9B8] hover:text-white rounded-xl text-xs font-bold transition-all shadow-xs flex items-center justify-center space-x-1.5"
          >
            <Printer className="w-4 h-4 text-[#C6A66B]" />
            <span>Print Invoice</span>
          </button>
          <button
            type="button"
            onClick={handleSendWhatsApp}
            className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs flex items-center justify-center space-x-1.5"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Share on WhatsApp</span>
          </button>
        </div>

      </div>
    </div>
  );
};
