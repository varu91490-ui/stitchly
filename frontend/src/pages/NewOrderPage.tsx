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
  Scissors,
  Palette,
  Layers,
  Calendar,
  IndianRupee,
  ShoppingBag
} from 'lucide-react';

export const NewOrderPage: React.FC = () => {
  const { t, language } = useTranslation();
  const [searchParams] = useSearchParams();
  const preselectedCustId = searchParams.get('customer_id');
  const preselectedDesign = searchParams.get('design') || '';
  const preselectedFabric = searchParams.get('fabric') || '';
  const preselectedGarment = searchParams.get('garment') || 'Blouse';
  const preselectedMeasId = searchParams.get('measurement_id');
  const navigate = useNavigate();

  const [customers, setCustomers] = useState<Customer[]>([]);
  const [selectedCustomerId, setSelectedCustomerId] = useState<number | ''>(
    preselectedCustId ? parseInt(preselectedCustId) : ''
  );

  // Customer Measurements
  const [customerMeasurements, setCustomerMeasurements] = useState<Measurement[]>([]);
  const [selectedMeasurementId, setSelectedMeasurementId] = useState<number | ''>(
    preselectedMeasId ? parseInt(preselectedMeasId) : ''
  );

  // Pricing Mode
  const [pricingMode, setPricingMode] = useState<'GARMENT_WISE' | 'COMBINED'>('GARMENT_WISE');
  const [combinedTotal, setCombinedTotal] = useState<string>('');

  // Garment Items
  const [items, setItems] = useState<OrderItem[]>([
    {
      garment_name: preselectedGarment,
      quantity: 1,
      unit_price: 450,
      line_total: 450,
      design_ref: preselectedDesign,
      fabric_ref: preselectedFabric,
    },
  ]);

  // Advance & Delivery & Specs
  const [advanceAmount, setAdvanceAmount] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<'CASH' | 'UPI' | 'OTHER'>('CASH');
  const [deliveryDate, setDeliveryDate] = useState<string>('');
  const [designRef, setDesignRef] = useState<string>(preselectedDesign);
  const [fabricRef, setFabricRef] = useState<string>(preselectedFabric);
  const [notes, setNotes] = useState<string>('');

  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    customerService.list().then(setCustomers).catch(console.error);
  }, []);

  useEffect(() => {
    if (selectedCustomerId) {
      measurementService.getByCustomer(Number(selectedCustomerId))
        .then((mList) => {
          setCustomerMeasurements(mList);
          if (preselectedMeasId) {
            handleApplyMeasurement(parseInt(preselectedMeasId), mList);
          }
        })
        .catch(console.error);
    } else {
      setCustomerMeasurements([]);
      setSelectedMeasurementId('');
    }
  }, [selectedCustomerId]);

  const handleApplyMeasurement = (measId: number, list = customerMeasurements) => {
    const meas = list.find((m) => m.id === measId);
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
        design_ref: designRef || '',
        fabric_ref: fabricRef || '',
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

  const balanceDue = (): number => {
    const tot = calculatedOrderTotal();
    const adv = parseFloat(advanceAmount) || 0;
    return Math.max(0, tot - adv);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!selectedCustomerId) {
      setError(language === 'kn' ? 'ದಯವಿಟ್ಟು ಗ್ರಾಹಕರನ್ನು ಆಯ್ಕೆಮಾಡಿ' : 'Please select a customer');
      return;
    }
    if (items.length === 0) {
      setError(language === 'kn' ? 'ಕನಿಷ್ಠ ಒಂದು ವಸ್ತ್ರವನ್ನು ಸೇರಿಸಿ' : 'Please add at least one garment');
      return;
    }

    const total = calculatedOrderTotal();
    if (total <= 0) {
      setError(language === 'kn' ? 'ಆರ್ಡರ್ ಒಟ್ಟು ಮೊತ್ತವು 0 ಗಿಂತ ಹೆಚ್ಚಿರಬೇಕು' : 'Total order amount must be greater than zero');
      return;
    }

    setLoading(true);

    try {
      const orderData = {
        customer_id: Number(selectedCustomerId),
        pricing_mode: pricingMode,
        total_amount: total,
        advance_paid: parseFloat(advanceAmount) || 0,
        payment_method: paymentMethod,
        expected_delivery_date: deliveryDate ? new Date(deliveryDate).toISOString() : undefined,
        notes: notes || undefined,
        items: items.map((it) => ({
          garment_name: it.garment_name,
          quantity: it.quantity,
          unit_price: pricingMode === 'COMBINED' ? 0 : it.unit_price,
          line_total: pricingMode === 'COMBINED' ? 0 : it.line_total,
          design_ref: it.design_ref || designRef || undefined,
          fabric_ref: it.fabric_ref || fabricRef || undefined,
          notes: it.notes || undefined,
        })),
      };

      const created = await orderService.create(orderData);
      window.dispatchEvent(new Event('order_updated'));
      navigate(`/orders/${created.id}`);
    } catch (err: any) {
      setError(err.message || 'Failed to create order');
    } finally {
      setLoading(false);
    }
  };

  const standardGarments = [
    { label: t.garmentBlouse, defaultPrice: 450 },
    { label: t.garmentKurti, defaultPrice: 350 },
    { label: t.garmentChuridar, defaultPrice: 400 },
    { label: t.garmentSareeFalls, defaultPrice: 150 },
    { label: t.garmentLehenga, defaultPrice: 1200 },
    { label: t.garmentPant, defaultPrice: 500 },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300 max-w-3xl mx-auto">
      
      {/* Header */}
      <div className="flex items-center space-x-3">
        <Link
          to="/orders"
          className="p-2.5 bg-white rounded-xl border border-[#E5E7EB] text-[#17243A] hover:bg-[#F5F4F0] shadow-xs transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-[#17243A] flex items-center space-x-2">
            <span>{t.createNewOrder}</span>
          </h2>
          <p className="text-xs text-[#788394] font-medium mt-0.5">
            {language === 'kn'
              ? 'ಗ್ರಾಹಕರ ಹೊಸ ಆರ್ಡರ್, ಅಳತೆಗಳು ಹಾಗೂ ಮುಂಗಡ ಪಾವತಿಯನ್ನು ನಮೂದಿಸಿ'
              : 'Itemized garment booking with digital measurements and advance receipts'}
          </p>
        </div>
      </div>

      {error && (
        <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs font-bold">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        
        {/* Step 1: Customer Selection */}
        <div className="studio-card p-5 space-y-3">
          <label className="block text-xs font-black uppercase tracking-wider text-[#17243A]">
            1. {t.customerName} *
          </label>
          <div className="flex space-x-2">
            <select
              value={selectedCustomerId}
              onChange={(e) => setSelectedCustomerId(e.target.value ? Number(e.target.value) : '')}
              required
              className="flex-1 px-3.5 py-2.5 bg-[#F5F4F0] border border-[#E5E7EB] rounded-xl text-xs font-bold text-[#202B3C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C6A66B]"
            >
              <option value="">-- {language === 'kn' ? 'ಗ್ರಾಹಕರನ್ನು ಆಯ್ಕೆಮಾಡಿ' : 'Select Customer'} --</option>
              {customers.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} {c.phone ? `(${c.phone})` : ''}
                </option>
              ))}
            </select>
            <Link
              to="/customers"
              className="px-3 py-2 bg-[#F5F4F0] hover:bg-slate-200 text-[#17243A] border border-[#E5E7EB] rounded-xl text-xs font-bold flex items-center space-x-1"
            >
              <Plus className="w-4 h-4 text-[#C6A66B]" />
              <span className="hidden sm:inline">New Client</span>
            </Link>
          </div>

          {/* Autofill from Customer Saved Measurements */}
          {customerMeasurements.length > 0 && (
            <div className="pt-2">
              <span className="text-[10px] font-bold text-[#C6A66B] uppercase tracking-wider block mb-1">
                Autofill Saved Measurement Profile:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {customerMeasurements.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => handleApplyMeasurement(m.id)}
                    className={`px-3 py-1 text-xs font-bold rounded-lg border transition-all ${
                      selectedMeasurementId === m.id
                        ? 'bg-[#17243A] text-[#E8D9B8] border-[#C6A66B]'
                        : 'bg-[#F5F4F0] text-[#202B3C] border-[#E5E7EB] hover:bg-slate-200'
                    }`}
                  >
                    {m.garment_type.toUpperCase()} ({m.unit})
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Step 2: Garment Items */}
        <div className="studio-card p-5 space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-xs font-black uppercase tracking-wider text-[#17243A]">
              2. {t.garments} & Tailoring Items
            </label>
            
            {/* Pricing Mode Switcher */}
            <div className="flex p-1 bg-[#F5F4F0] rounded-xl border border-[#E5E7EB]">
              <button
                type="button"
                onClick={() => setPricingMode('GARMENT_WISE')}
                className={`px-2.5 py-1 text-[11px] font-bold rounded-lg transition-all ${
                  pricingMode === 'GARMENT_WISE' ? 'bg-white text-[#17243A] shadow-xs' : 'text-[#788394]'
                }`}
              >
                Itemized
              </button>
              <button
                type="button"
                onClick={() => setPricingMode('COMBINED')}
                className={`px-2.5 py-1 text-[11px] font-bold rounded-lg transition-all ${
                  pricingMode === 'COMBINED' ? 'bg-white text-[#17243A] shadow-xs' : 'text-[#788394]'
                }`}
              >
                Combined
              </button>
            </div>
          </div>

          {/* Quick Garment Add Chips */}
          <div className="flex flex-wrap gap-1.5 pb-1">
            {standardGarments.map((g) => (
              <button
                key={g.label}
                type="button"
                onClick={() => handleAddItem(g.label, g.defaultPrice)}
                className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-[#F5F4F0] hover:bg-[#FAF5EA] text-[#202B3C] border border-[#E5E7EB] hover:border-[#C6A66B]/50 flex items-center space-x-1"
              >
                <span>+ {g.label}</span>
              </button>
            ))}
          </div>

          {/* Items Table / List */}
          <div className="space-y-2.5">
            {items.map((item, idx) => (
              <div
                key={idx}
                className="p-3 bg-[#F5F4F0] rounded-xl border border-[#E5E7EB] space-y-2"
              >
                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={item.garment_name}
                    onChange={(e) => handleItemChange(idx, 'garment_name', e.target.value)}
                    required
                    placeholder="Garment Name"
                    className="flex-1 px-3 py-1.5 bg-white border border-[#E5E7EB] rounded-lg text-xs font-bold text-[#17243A]"
                  />

                  <div className="w-20">
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) => handleItemChange(idx, 'quantity', parseInt(e.target.value) || 1)}
                      className="w-full px-2 py-1.5 bg-white border border-[#E5E7EB] rounded-lg text-xs font-bold text-center text-[#17243A]"
                      title="Quantity"
                    />
                  </div>

                  {pricingMode === 'GARMENT_WISE' && (
                    <div className="w-24">
                      <input
                        type="number"
                        min="0"
                        step="10"
                        value={item.unit_price}
                        onChange={(e) => handleItemChange(idx, 'unit_price', parseFloat(e.target.value) || 0)}
                        placeholder="₹ Unit"
                        className="w-full px-2 py-1.5 bg-white border border-[#E5E7EB] rounded-lg text-xs font-bold text-right text-[#17243A]"
                      />
                    </div>
                  )}

                  {items.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveItem(idx)}
                      className="p-1.5 rounded-lg hover:bg-rose-100 text-slate-400 hover:text-rose-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <input
                    type="text"
                    value={item.design_ref || ''}
                    onChange={(e) => handleItemChange(idx, 'design_ref', e.target.value)}
                    placeholder="Design Ref (e.g. BL-101 Royal Princess Cut)"
                    className="w-full px-2.5 py-1 bg-white border border-[#E5E7EB] rounded-lg text-[11px] text-[#202B3C]"
                  />
                  <input
                    type="text"
                    value={item.fabric_ref || ''}
                    onChange={(e) => handleItemChange(idx, 'fabric_ref', e.target.value)}
                    placeholder="Fabric Spec (e.g. Mulberry Silk)"
                    className="w-full px-2.5 py-1 bg-white border border-[#E5E7EB] rounded-lg text-[11px] text-[#202B3C]"
                  />
                </div>
              </div>
            ))}
          </div>

          {pricingMode === 'COMBINED' && (
            <div>
              <label className="block text-xs font-bold text-[#202B3C] mb-1">
                {t.combinedPricing} (₹) *
              </label>
              <input
                type="number"
                min="1"
                value={combinedTotal}
                onChange={(e) => setCombinedTotal(e.target.value)}
                required
                placeholder="Total package stitched price"
                className="w-full px-3 py-2 bg-[#F5F4F0] border border-[#E5E7EB] rounded-xl text-sm font-black text-[#17243A]"
              />
            </div>
          )}
        </div>

        {/* Step 3: Advance Payment, Delivery Date & Notes */}
        <div className="studio-card p-5 space-y-4">
          <label className="block text-xs font-black uppercase tracking-wider text-[#17243A]">
            3. Financial Terms & Delivery
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#202B3C] mb-1">
                {t.advancePaid} (₹)
              </label>
              <input
                type="number"
                min="0"
                step="10"
                value={advanceAmount}
                onChange={(e) => setAdvanceAmount(e.target.value)}
                placeholder="0.00"
                className="w-full px-3 py-2 bg-[#F5F4F0] border border-[#E5E7EB] rounded-xl text-sm font-black text-emerald-700"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#202B3C] mb-1">
                {t.deliveryDate}
              </label>
              <input
                type="date"
                value={deliveryDate}
                onChange={(e) => setDeliveryDate(e.target.value)}
                className="w-full px-3 py-2 bg-[#F5F4F0] border border-[#E5E7EB] rounded-xl text-xs font-bold text-[#17243A]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#202B3C] mb-1">
              {t.specialInstructions}
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              placeholder="Neckline depths, hook placement, piping preference, lining notes..."
              className="w-full px-3 py-2 bg-[#F5F4F0] border border-[#E5E7EB] rounded-xl text-xs font-medium text-[#202B3C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C6A66B]"
            />
          </div>

          {/* Financial Calculation Summary Bar */}
          <div className="p-3.5 bg-[#FAF5EA] rounded-xl border border-[#C6A66B]/30 flex items-center justify-between text-xs font-bold">
            <div>
              <span className="text-[#788394] block text-[10px]">TOTAL VALUE:</span>
              <span className="text-base font-black text-[#17243A]">₹{calculatedOrderTotal()}</span>
            </div>
            <div>
              <span className="text-emerald-800 block text-[10px]">ADVANCE:</span>
              <span className="text-base font-black text-emerald-800">₹{parseFloat(advanceAmount) || 0}</span>
            </div>
            <div className="text-right">
              <span className="text-[#C6A66B] block text-[10px]">BALANCE DUE:</span>
              <span className="text-base font-black text-[#C6A66B]">₹{balanceDue()}</span>
            </div>
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 bg-[#17243A] hover:bg-[#233653] text-[#E8D9B8] hover:text-white rounded-xl text-sm font-extrabold shadow-sm transition-all flex items-center justify-center space-x-2 border border-[#C6A66B]/30 disabled:opacity-50"
        >
          {loading ? (
            <span>{t.loading}</span>
          ) : (
            <>
              <Check className="w-4 h-4 text-[#C6A66B]" />
              <span>{t.saveOrder}</span>
            </>
          )}
        </button>

      </form>

    </div>
  );
};
