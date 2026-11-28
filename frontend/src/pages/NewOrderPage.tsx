import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { customerService } from '../services/customers';
import { orderService } from '../services/orders';
import { measurementService } from '../services/measurements';
import { Customer, OrderItem, Measurement } from '../types';
import { useTranslation } from '../i18n/LanguageContext';
import {
  ArrowLeft,
  Plus,
  Trash2,
  Check,
  Ruler,
  Scissors
} from 'lucide-react';

export const NewOrderPage: React.FC = () => {
  const { t, language } = useTranslation();
  const [searchParams] = useSearchParams();
  const preselectedCustId = searchParams.get('customer_id');
  const navigate = useNavigate();

  const [customers, setCustomers] = useState<Customer[]>([]);
  const [selectedCustomerId, setSelectedCustomerId] = useState<number | ''>(
    preselectedCustId ? parseInt(preselectedCustId) : ''
  );

  // Customer Measurements
  const [customerMeasurements, setCustomerMeasurements] = useState<Measurement[]>([]);
  const [selectedMeasurementId, setSelectedMeasurementId] = useState<number | ''>('');

  // Pricing Mode
  const [pricingMode, setPricingMode] = useState<'GARMENT_WISE' | 'COMBINED'>('GARMENT_WISE');
  const [combinedTotal, setCombinedTotal] = useState<string>('');

  // Garment Items
  const [items, setItems] = useState<OrderItem[]>([
    { garment_name: 'Blouse', quantity: 1, unit_price: 450, line_total: 450, design_ref: '', fabric_ref: '' },
  ]);

  // Advance & Delivery & Specs
  const [advanceAmount, setAdvanceAmount] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<'CASH' | 'UPI' | 'OTHER'>('CASH');
  const [deliveryDate, setDeliveryDate] = useState<string>('');
  const [designRef, setDesignRef] = useState<string>('');
  const [fabricRef, setFabricRef] = useState<string>('');
  const [notes, setNotes] = useState<string>('');

  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    customerService.list().then(setCustomers).catch(console.error);
  }, []);

  useEffect(() => {
    if (selectedCustomerId) {
      measurementService.getByCustomer(Number(selectedCustomerId))
        .then(setCustomerMeasurements)
        .catch(console.error);
    } else {
      setCustomerMeasurements([]);
      setSelectedMeasurementId('');
    }
  }, [selectedCustomerId]);

  const handleApplyMeasurement = (measId: number) => {
    const meas = customerMeasurements.find((m) => m.id === measId);
    if (!meas) return;
    setSelectedMeasurementId(measId);

    try {
      const parsed = JSON.parse(meas.measurements_data);
      const formatted = Object.entries(parsed)
        .map(([k, v]) => `${k}: ${v}${meas.unit}`)
        .join(', ');
      
      const newNote = `[${meas.garment_type.toUpperCase()} MEASUREMENT: ${formatted}] ${meas.notes ? `(${meas.notes})` : ''}`;
      setNotes((prev) => (prev ? `${prev}\n${newNote}` : newNote));
    } catch {
      // ignore
    }
  };

  const handleItemChange = (index: number, field: keyof OrderItem, val: any) => {
    const updated = [...items];
    (updated[index] as any)[field] = val;
    if (field === 'quantity' || field === 'unit_price') {
      const q = updated[index].quantity || 0;
      const u = updated[index].unit_price || 0;
      updated[index].line_total = q * u;
    }
    setItems(updated);
  };

  const handleAddItem = (garmentName: string = 'Blouse', defaultPrice: number = 450) => {
    setItems([
      ...items,
      {
        garment_name: garmentName,
        quantity: 1,
        unit_price: defaultPrice,
        line_total: defaultPrice,
        design_ref: '',
        fabric_ref: '',
      },
    ]);
  };

  const handleRemoveItem = (idx: number) => {
    setItems(items.filter((_, i) => i !== idx));
  };

  const calculatedOrderTotal = (): number => {
    if (pricingMode === 'COMBINED') {
      return parseFloat(combinedTotal) || 0;
    }
    return items.reduce((acc, curr) => acc + (curr.line_total || 0), 0);
  };

  const setQuickDate = (daysFromNow: number) => {
    const d = new Date();
    d.setDate(d.getDate() + daysFromNow);
    setDeliveryDate(d.toISOString().split('T')[0]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCustomerId) {
      setError(language === 'kn' ? 'ದಯವಿಟ್ಟು ಗ್ರಾಹಕರನ್ನು ಆಯ್ಕೆಮಾಡಿ' : 'Please select a customer');
      return;
    }
    if (items.length === 0) {
      setError(language === 'kn' ? 'ಕನಿಷ್ಠ ಒಂದು ಬಟ್ಟೆಯ ವಿವರವನ್ನು ಸೇರಿಸಿ' : 'Please add at least one garment');
      return;
    }
    if (pricingMode === 'COMBINED' && (!combinedTotal || parseFloat(combinedTotal) <= 0)) {
      setError(language === 'kn' ? 'ಒಟ್ಟು ಮೊತ್ತವನ್ನು ನಮೂದಿಸಿ' : 'Please enter total amount');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const totalAmt = calculatedOrderTotal();
      const advAmt = advanceAmount ? parseFloat(advanceAmount) : undefined;
      const delDate = deliveryDate ? new Date(deliveryDate).toISOString() : null;

      const created = await orderService.create({
        customer_id: Number(selectedCustomerId),
        pricing_mode: pricingMode,
        total_amount: totalAmt,
        items,
        expected_delivery_date: delDate,
        advance_amount: advAmt,
        payment_method: paymentMethod,
        design_ref: designRef || undefined,
        fabric_ref: fabricRef || undefined,
        notes: notes || undefined,
      });

      window.dispatchEvent(new Event('order_updated'));
      navigate(`/orders/${created.id}`);
    } catch (err: any) {
      setError(err.message || 'ಆರ್ಡರ್ ಉಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ');
    } finally {
      setLoading(false);
    }
  };

  const total = calculatedOrderTotal();
  const advance = parseFloat(advanceAmount) || 0;
  const balance = Math.max(0, total - advance);

  const garmentPresets = [
    { name: t.garmentBlouse, raw: 'Blouse', price: 450 },
    { name: t.garmentKurti, raw: 'Kurti', price: 500 },
    { name: t.garmentChuridar, raw: 'Churidar', price: 650 },
    { name: t.garmentSareeFalls, raw: 'Saree Falls', price: 150 },
    { name: t.garmentLehenga, raw: 'Lehenga', price: 1200 },
    { name: t.garmentPant, raw: 'Trouser', price: 550 },
    { name: t.garmentAlteration, raw: 'Alteration', price: 100 },
  ];

  return (
    <div className="space-y-5 animate-fadeIn max-w-3xl mx-auto">
      
      {/* Header */}
      <div className="flex items-center space-x-3">
        <Link
          to="/orders"
          className="p-2.5 bg-white rounded-2xl border border-[#DDD0FF] text-[#29213D] hover:bg-[#F7F4FF] shadow-sm transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-[#29213D] flex items-center space-x-2">
            <Scissors className="w-6 h-6 text-[#7653C9]" />
            <span>{t.createNewOrder}</span>
          </h2>
          <p className="text-xs text-slate-500 font-semibold">{t.appTagline}</p>
        </div>
      </div>

      {error && (
        <div className="p-3.5 bg-red-50 text-red-700 text-xs sm:text-sm rounded-2xl font-semibold border border-red-200">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        
        {/* Customer Selection Card */}
        <div className="royal-card p-5 shadow-royal space-y-3">
          <label className="block text-xs font-black text-[#29213D] uppercase tracking-wider">
            1. {t.customerName} *
          </label>
          <div className="flex space-x-2">
            <select
              required
              value={selectedCustomerId}
              onChange={(e) => setSelectedCustomerId(e.target.value ? Number(e.target.value) : '')}
              className="flex-1 px-3 py-2.5 bg-[#F7F4FF] border border-[#DDD0FF] rounded-xl text-sm font-bold text-[#29213D] focus:ring-2 focus:ring-[#7653C9]"
            >
              <option value="">-- {t.customerName} {language === 'kn' ? 'ಆಯ್ಕೆಮಾಡಿ' : language === 'hi' ? 'चुनें' : 'Select'} --</option>
              {customers.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} {c.phone ? `(${c.phone})` : ''}
                </option>
              ))}
            </select>
            <Link
              to="/customers"
              className="px-3.5 py-2.5 bg-[#7653C9]/10 hover:bg-[#7653C9]/20 text-[#7653C9] border border-[#7653C9]/30 rounded-xl text-xs font-bold flex items-center space-x-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{language === 'kn' ? 'ಹೊಸ' : language === 'hi' ? 'नया' : 'New'}</span>
            </Link>
          </div>

          {/* Saved Measurements Autofill Chip */}
          {customerMeasurements.length > 0 && (
            <div className="pt-2 border-t border-[#DDD0FF]/40">
              <span className="text-[11px] font-bold text-[#7653C9] flex items-center space-x-1 mb-1.5">
                <Ruler className="w-3.5 h-3.5" />
                <span>{t.savedMeasurementsForCustomer}:</span>
              </span>
              <div className="flex flex-wrap gap-1.5">
                {customerMeasurements.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => handleApplyMeasurement(m.id)}
                    className={`px-2.5 py-1 rounded-xl text-[11px] font-bold border transition-all ${
                      selectedMeasurementId === m.id
                        ? 'bg-[#7653C9] text-white border-[#7653C9] shadow-sm'
                        : 'bg-[#F7F4FF] text-[#29213D] border-[#DDD0FF] hover:border-[#7653C9]'
                    }`}
                  >
                    {m.garment_type} {m.title ? `(${m.title})` : ''} - {t.useThisMeasurement}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Garment Quick Chips Selector */}
        <div className="royal-card p-5 shadow-royal space-y-3">
          <div className="flex justify-between items-center">
            <label className="text-xs font-black text-[#29213D] uppercase tracking-wider">
              2. {t.garments}
            </label>
            {/* Pricing Mode Toggle */}
            <div className="flex bg-[#F7F4FF] rounded-xl p-0.5 border border-[#DDD0FF]">
              <button
                type="button"
                onClick={() => setPricingMode('GARMENT_WISE')}
                className={`px-2.5 py-1 text-[11px] font-bold rounded-lg transition-all ${
                  pricingMode === 'GARMENT_WISE' ? 'bg-[#7653C9] text-white shadow-sm' : 'text-slate-500'
                }`}
              >
                {t.garmentWisePricing}
              </button>
              <button
                type="button"
                onClick={() => setPricingMode('COMBINED')}
                className={`px-2.5 py-1 text-[11px] font-bold rounded-lg transition-all ${
                  pricingMode === 'COMBINED' ? 'bg-[#7653C9] text-white shadow-sm' : 'text-slate-500'
                }`}
              >
                {t.combinedPricing}
              </button>
            </div>
          </div>

          {/* Quick presets chips */}
          <div className="flex flex-wrap gap-1.5">
            {garmentPresets.map((p, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleAddItem(p.raw, p.price)}
                className="px-2.5 py-1 rounded-xl bg-[#F7F4FF] hover:bg-[#DDD0FF]/50 border border-[#DDD0FF] text-[11px] font-bold text-[#29213D] flex items-center space-x-1 transition-colors"
              >
                <span>+ {p.name}</span>
                <span className="text-slate-400 font-semibold">(₹{p.price})</span>
              </button>
            ))}
          </div>

          {/* Order Items Table / Rows */}
          <div className="space-y-2 pt-2">
            {items.map((it, idx) => (
              <div
                key={idx}
                className="p-3 rounded-2xl bg-[#F7F4FF] border border-[#DDD0FF] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2"
              >
                <div className="flex-1 w-full sm:w-auto">
                  <input
                    type="text"
                    value={it.garment_name}
                    onChange={(e) => handleItemChange(idx, 'garment_name', e.target.value)}
                    placeholder="Garment name"
                    className="w-full px-2.5 py-1.5 bg-white border border-[#DDD0FF] rounded-xl text-xs font-bold text-[#29213D]"
                  />
                  <div className="grid grid-cols-2 gap-2 mt-1.5">
                    <input
                      type="text"
                      value={it.design_ref || ''}
                      onChange={(e) => handleItemChange(idx, 'design_ref', e.target.value)}
                      placeholder="Neck / back cut (Optional)"
                      className="w-full px-2 py-1 bg-white border border-[#DDD0FF] rounded-lg text-[11px] text-slate-700"
                    />
                    <input
                      type="text"
                      value={it.fabric_ref || ''}
                      onChange={(e) => handleItemChange(idx, 'fabric_ref', e.target.value)}
                      placeholder="Fabric notes (Optional)"
                      className="w-full px-2 py-1 bg-white border border-[#DDD0FF] rounded-lg text-[11px] text-slate-700"
                    />
                  </div>
                </div>

                <div className="flex items-center space-x-2 self-end sm:self-center">
                  <div className="w-16">
                    <span className="text-[10px] text-slate-400 block sm:hidden">Qty</span>
                    <input
                      type="number"
                      min="1"
                      value={it.quantity}
                      onChange={(e) => handleItemChange(idx, 'quantity', parseInt(e.target.value) || 1)}
                      className="w-full px-2 py-1 bg-white border border-[#DDD0FF] rounded-xl text-xs font-bold text-center text-[#29213D]"
                    />
                  </div>

                  {pricingMode === 'GARMENT_WISE' && (
                    <div className="w-20">
                      <span className="text-[10px] text-slate-400 block sm:hidden">Price</span>
                      <input
                        type="number"
                        min="0"
                        step="10"
                        value={it.unit_price}
                        onChange={(e) => handleItemChange(idx, 'unit_price', parseFloat(e.target.value) || 0)}
                        className="w-full px-2 py-1 bg-white border border-[#DDD0FF] rounded-xl text-xs font-bold text-center text-[#29213D]"
                      />
                    </div>
                  )}

                  {pricingMode === 'GARMENT_WISE' && (
                    <span className="text-xs font-black text-[#29213D] w-16 text-right">
                      ₹{it.line_total}
                    </span>
                  )}

                  {items.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveItem(idx)}
                      className="p-1.5 text-slate-400 hover:text-red-500 rounded-lg hover:bg-red-50 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {pricingMode === 'COMBINED' && (
            <div className="pt-2">
              <label className="block text-xs font-bold text-[#29213D] mb-1">
                {t.combinedPricing} ({t.totalAmount} ₹) *
              </label>
              <input
                type="number"
                required
                value={combinedTotal}
                onChange={(e) => setCombinedTotal(e.target.value)}
                placeholder="1000"
                className="w-full px-3 py-2 bg-[#F7F4FF] border border-[#DDD0FF] rounded-xl text-base font-bold text-[#29213D]"
              />
            </div>
          )}
        </div>

        {/* Delivery & Financial Specs */}
        <div className="royal-card p-5 shadow-royal space-y-3">
          <label className="block text-xs font-black text-[#29213D] uppercase tracking-wider">
            3. {t.deliveryDate} & {t.advancePaid}
          </label>

          {/* Quick Date buttons */}
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">
              {t.deliveryDate}
            </label>
            <div className="flex flex-wrap gap-1.5 mb-2">
              <button
                type="button"
                onClick={() => setQuickDate(1)}
                className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-[#F7F4FF] border border-[#DDD0FF] text-[#29213D] hover:bg-[#DDD0FF]/40"
              >
                +1 {language === 'kn' ? 'ದಿನ (ನಾಳೆ)' : language === 'hi' ? 'दिन (कल)' : 'Day (Tomorrow)'}
              </button>
              <button
                type="button"
                onClick={() => setQuickDate(3)}
                className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-[#F7F4FF] border border-[#DDD0FF] text-[#29213D] hover:bg-[#DDD0FF]/40"
              >
                +3 {language === 'kn' ? 'ದಿನಗಳು' : language === 'hi' ? 'दिन' : 'Days'}
              </button>
              <button
                type="button"
                onClick={() => setQuickDate(7)}
                className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-[#F7F4FF] border border-[#DDD0FF] text-[#29213D] hover:bg-[#DDD0FF]/40"
              >
                +1 {language === 'kn' ? 'ವಾರ' : language === 'hi' ? 'सप्ताह' : 'Week'}
              </button>
              <button
                type="button"
                onClick={() => setQuickDate(14)}
                className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-[#F7F4FF] border border-[#DDD0FF] text-[#29213D] hover:bg-[#DDD0FF]/40"
              >
                +2 {language === 'kn' ? 'ವಾರಗಳು' : language === 'hi' ? 'सप्ताह' : 'Weeks'}
              </button>
            </div>
            <input
              type="date"
              value={deliveryDate}
              onChange={(e) => setDeliveryDate(e.target.value)}
              className="w-full px-3 py-2 bg-[#F7F4FF] border border-[#DDD0FF] rounded-xl text-sm font-semibold text-[#29213D]"
            />
          </div>

          {/* Advance & Payment Method */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">
                {t.advancePaid} (₹)
              </label>
              <input
                type="number"
                step="50"
                value={advanceAmount}
                onChange={(e) => setAdvanceAmount(e.target.value)}
                placeholder="200"
                className="w-full px-3 py-2 bg-[#F7F4FF] border border-[#DDD0FF] rounded-xl text-sm font-bold text-[#29213D]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">
                {language === 'kn' ? 'ಮುಂಗಡ ಪಾವತಿ ವಿಧಾನ' : language === 'hi' ? 'भुगतान विधि' : 'Advance Payment Method'}
              </label>
              <div className="flex bg-[#F7F4FF] rounded-xl p-1 border border-[#DDD0FF]">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('CASH')}
                  className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${
                    paymentMethod === 'CASH' ? 'bg-[#7653C9] text-white shadow-sm' : 'text-slate-500'
                  }`}
                >
                  Cash
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('UPI')}
                  className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${
                    paymentMethod === 'UPI' ? 'bg-[#7653C9] text-white shadow-sm' : 'text-slate-500'
                  }`}
                >
                  UPI
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">
                {t.designReference}
              </label>
              <input
                type="text"
                value={designRef}
                onChange={(e) => setDesignRef(e.target.value)}
                placeholder="e.g. Silk Saree Blouse / U-Neck"
                className="w-full px-3 py-2 bg-[#F7F4FF] border border-[#DDD0FF] rounded-xl text-xs font-semibold text-[#29213D]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">
                {t.fabricDetails}
              </label>
              <input
                type="text"
                value={fabricRef}
                onChange={(e) => setFabricRef(e.target.value)}
                placeholder="e.g. Mysore Silk / Cotton Lining"
                className="w-full px-3 py-2 bg-[#F7F4FF] border border-[#DDD0FF] rounded-xl text-xs font-semibold text-[#29213D]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">
              {t.specialInstructions}
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Lining material included, boat neck front, latkan lace on back"
              className="w-full px-3 py-2 bg-[#F7F4FF] border border-[#DDD0FF] rounded-xl text-xs font-medium text-[#29213D]"
            />
          </div>
        </div>

        {/* Calculation & Summary Footer Card */}
        <div className="royal-card p-5 shadow-royal-lg bg-gradient-to-r from-[#29213D] to-[#3B2C5C] text-white space-y-3">
          <div className="flex justify-between items-center text-xs text-[#DDD0FF]">
            <span>{t.totalAmount}:</span>
            <span className="text-base font-bold text-white">₹{total}</span>
          </div>
          <div className="flex justify-between items-center text-xs text-[#DDD0FF]">
            <span>{t.advancePaid}:</span>
            <span className="text-base font-bold text-emerald-300">₹{advance}</span>
          </div>
          <div className="flex justify-between items-center text-sm font-black pt-2 border-t border-white/20">
            <span>{t.balanceDue}:</span>
            <span className="text-xl font-black text-amber-300">₹{balance}</span>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-gradient-to-r from-[#7653C9] to-[#A78BFA] hover:from-[#603FA8] hover:to-[#7653C9] text-white rounded-2xl font-black text-sm shadow-royal flex items-center justify-center space-x-2 transition-all active:scale-98 mt-2"
          >
            <Check className="w-5 h-5 text-amber-300" />
            <span>{loading ? t.loading : t.saveOrder}</span>
          </button>
        </div>

      </form>

    </div>
  );
};
