import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { customerService } from '../services/customers';
import { measurementService } from '../services/measurements';
import { Customer, Measurement } from '../types';
import { useTranslation } from '../i18n/LanguageContext';
import {
  Ruler,
  Search,
  User,
  Plus,
  Edit2,
  Trash2,
  ShoppingBag,
  Calendar,
  CheckCircle2,
  ShieldCheck,
  X,
  ArrowRight
} from 'lucide-react';

export const MeasurementsPage: React.FC = () => {
  const { t, language } = useTranslation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const preselectedCustomerId = searchParams.get('customer_id');

  const [customers, setCustomers] = useState<Customer[]>([]);
  const [selectedCustomerId, setSelectedCustomerId] = useState<string>(preselectedCustomerId || '');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [customerMeasurements, setCustomerMeasurements] = useState<Measurement[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [measurementsLoading, setMeasurementsLoading] = useState<boolean>(false);
  const [customerSearch, setCustomerSearch] = useState<string>('');

  // Active Garment Tab in view
  const [activeGarmentTab, setActiveGarmentTab] = useState<'blouse' | 'kurti' | 'trouser' | 'all'>('all');

  // New / Edit Measurement Modal
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [editingMeasurement, setEditingMeasurement] = useState<Measurement | null>(null);
  const [formGarmentType, setFormGarmentType] = useState<string>('blouse');
  const [formUnit, setFormUnit] = useState<'inches' | 'cm'>('inches');
  const [formNotes, setFormNotes] = useState<string>('');
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState<boolean>(false);

  // Load Customers
  useEffect(() => {
    customerService.list()
      .then((data) => {
        setCustomers(data);
        if (preselectedCustomerId) {
          const found = data.find((c) => String(c.id) === preselectedCustomerId);
          if (found) setSelectedCustomer(found);
        } else if (data.length > 0 && !selectedCustomerId) {
          setSelectedCustomerId(String(data[0].id));
          setSelectedCustomer(data[0]);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [preselectedCustomerId]);

  // Load Measurements when selected customer changes
  useEffect(() => {
    if (!selectedCustomerId) {
      setCustomerMeasurements([]);
      return;
    }
    const cust = customers.find((c) => String(c.id) === selectedCustomerId);
    if (cust) setSelectedCustomer(cust);

    setMeasurementsLoading(true);
    measurementService.getByCustomer(parseInt(selectedCustomerId))
      .then(setCustomerMeasurements)
      .catch(console.error)
      .finally(() => setMeasurementsLoading(false));
  }, [selectedCustomerId, customers]);

  // Garment field templates
  const blouseFields = [
    { key: 'shoulder', label: language === 'kn' ? 'ಹೆಗಲು (Shoulder)' : 'Shoulder' },
    { key: 'bust', label: language === 'kn' ? 'ಎದೆ ಸುತ್ತಳತೆ (Bust / Chest)' : 'Bust / Chest' },
    { key: 'waist', label: language === 'kn' ? 'ಸೊಂಟದ ಸುತ್ತಳತೆ (Waist)' : 'Waist' },
    { key: 'length', label: language === 'kn' ? 'ಬ್ಲೌಸ್ ಉದ್ದ (Blouse Length)' : 'Blouse Length' },
    { key: 'sleeve_length', label: language === 'kn' ? 'ತೋಳಿನ ಉದ್ದ (Sleeve Length)' : 'Sleeve Length' },
    { key: 'armhole', label: language === 'kn' ? 'ಕಂಕುಳು (Armhole)' : 'Armhole' },
    { key: 'front_neck', label: language === 'kn' ? 'ಮುಂಭಾಗದ ಕತ್ತು (Front Neck)' : 'Front Neck Depth' },
    { key: 'back_neck', label: language === 'kn' ? 'ಹಿಂಭಾಗದ ಕತ್ತು (Back Neck)' : 'Back Neck Depth' },
    { key: 'neck_width', label: language === 'kn' ? 'ಕತ್ತಿನ ಅಗಲ (Neck Width)' : 'Neck Width' },
  ];

  const kurtiFields = [
    { key: 'shoulder', label: language === 'kn' ? 'ಹೆಗಲು (Shoulder)' : 'Shoulder' },
    { key: 'bust', label: language === 'kn' ? 'ಎದೆ ಸುತ್ತಳತೆ (Bust)' : 'Bust / Chest' },
    { key: 'waist', label: language === 'kn' ? 'ಸೊಂಟದ ಸುತ್ತಳತೆ (Waist)' : 'Waist' },
    { key: 'hip', label: language === 'kn' ? 'ಸೊಂಟದ ಕೆಳಗೆ (Hip)' : 'Hip' },
    { key: 'length', label: language === 'kn' ? 'ಕುರ್ತಿ ಉದ್ದ (Dress Length)' : 'Dress Length' },
    { key: 'sleeve_length', label: language === 'kn' ? 'ತೋಳಿನ ಉದ್ದ (Sleeve Length)' : 'Sleeve Length' },
    { key: 'armhole', label: language === 'kn' ? 'ಕಂಕುಳು (Armhole)' : 'Armhole' },
    { key: 'neck_depth', label: language === 'kn' ? 'ಕತ್ತಿನ ಆಳ (Neck Depth)' : 'Neck Depth' },
  ];

  const trouserFields = [
    { key: 'waist', label: language === 'kn' ? 'ಸೊಂಟದ ಸುತ್ತಳತೆ (Waist)' : 'Waist' },
    { key: 'hip', label: language === 'kn' ? 'ಸೊಂಟದ ಕೆಳಗೆ (Hip)' : 'Hip' },
    { key: 'thigh', label: language === 'kn' ? 'ತೊಡೆ ಸುತ್ತಳತೆ (Thigh)' : 'Thigh' },
    { key: 'knee', label: language === 'kn' ? 'ಮೊಣಕಾಲು (Knee)' : 'Knee' },
    { key: 'length', label: language === 'kn' ? 'ಪ್ಯಾಂಟ್ ಉದ್ದ (Length)' : 'Outseam Length' },
    { key: 'inseam', label: language === 'kn' ? 'ಒಳ ಉದ್ದ (Inseam)' : 'Inseam' },
    { key: 'bottom', label: language === 'kn' ? 'ಕೆಳಭಾಗದ ಅಗಲ (Bottom Opening)' : 'Bottom Opening' },
  ];

  const getFieldsForType = (type: string) => {
    const tLower = type.toLowerCase();
    if (tLower.includes('blouse')) return blouseFields;
    if (tLower.includes('trouser') || tLower.includes('pant')) return trouserFields;
    return kurtiFields;
  };

  const handleOpenAdd = () => {
    if (!selectedCustomerId) {
      alert(language === 'kn' ? 'ದಯವಿಟ್ಟು ಮೊದಲು ಗ್ರಾಹಕರನ್ನು ಆಯ್ಕೆಮಾಡಿ' : 'Please select a customer first');
      return;
    }
    setEditingMeasurement(null);
    setFormGarmentType('blouse');
    setFormUnit('inches');
    setFormNotes('');
    setFormData({});
    setModalOpen(true);
  };

  const handleOpenEdit = (m: Measurement) => {
    setEditingMeasurement(m);
    setFormGarmentType(m.garment_type);
    setFormUnit(m.unit as 'inches' | 'cm');
    setFormNotes(m.notes || '');
    try {
      setFormData(typeof m.measurements_data === 'string' ? JSON.parse(m.measurements_data) : m.measurements_data || {});
    } catch {
      setFormData({});
    }
    setModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm(language === 'kn' ? 'ಈ ಅಳತೆಯನ್ನು ಅಳಿಸಲು ಖಚಿತವೇ?' : 'Are you sure you want to delete this measurement?')) return;
    try {
      await measurementService.delete(id);
      if (selectedCustomerId) {
        const updated = await measurementService.getByCustomer(parseInt(selectedCustomerId));
        setCustomerMeasurements(updated);
      }
    } catch (err: any) {
      alert(err.message || 'Failed to delete measurement');
    }
  };

  const handleSaveMeasurement = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCustomerId) return;
    setSaving(true);
    try {
      if (editingMeasurement) {
        await measurementService.update(editingMeasurement.id, {
          garment_type: formGarmentType,
          unit: formUnit,
          measurements_data: JSON.stringify(formData),
          notes: formNotes || undefined,
        });
      } else {
        await measurementService.create({
          customer_id: parseInt(selectedCustomerId),
          garment_type: formGarmentType,
          unit: formUnit,
          measurements_data: JSON.stringify(formData),
          notes: formNotes || undefined,
        });
      }
      setModalOpen(false);
      const updated = await measurementService.getByCustomer(parseInt(selectedCustomerId));
      setCustomerMeasurements(updated);
    } catch (err: any) {
      alert(err.message || 'Failed to save measurement');
    } finally {
      setSaving(false);
    }
  };

  const handleUseInOrder = (m: Measurement) => {
    navigate(`/orders/new?customer_id=${selectedCustomerId}&measurement_id=${m.id}&garment=${encodeURIComponent(m.garment_type)}`);
  };

  const filteredMeasurements = customerMeasurements.filter((m) => {
    if (activeGarmentTab === 'all') return true;
    return m.garment_type.toLowerCase().includes(activeGarmentTab);
  });

  const searchedCustomers = customers.filter((c) => {
    const q = customerSearch.toLowerCase().trim();
    if (!q) return true;
    return c.name.toLowerCase().includes(q) || (c.phone && c.phone.includes(q));
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Top Title & Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-[#17243A] flex items-center space-x-2">
            <Ruler className="w-6 h-6 text-[#C6A66B]" />
            <span>{t.measurementsTitle}</span>
          </h2>
          <p className="text-xs text-[#788394] font-medium mt-0.5">
            {language === 'kn'
              ? 'ಪ್ರತಿಯೊಬ್ಬ ಗ್ರಾಹಕರ ಬ್ಲೌಸ್, ಕುರ್ತಿ ಹಾಗೂ ಪ್ಯಾಂಟ್ ಅಳತೆಗಳ ಸುರಕ್ಷಿತ ಡಿಜಿಟಲ್ ರಿಜಿಸ್ಟರ್'
              : 'Digital anatomical measurement register with precision inches & cm specs'}
          </p>
        </div>

        {selectedCustomer && (
          <button
            type="button"
            onClick={handleOpenAdd}
            className="flex items-center space-x-1.5 px-3.5 py-2 bg-[#17243A] hover:bg-[#233653] text-[#E8D9B8] hover:text-white rounded-xl text-xs font-bold shadow-sm transition-all border border-[#C6A66B]/30"
          >
            <Plus className="w-4 h-4 text-[#C6A66B]" />
            <span>{t.newMeasurement}</span>
          </button>
        )}
      </div>

      {/* Main Grid: Customer Selector on Left, Measurements on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        
        {/* Left Column: Customer Selector (4 Cols) */}
        <div className="lg:col-span-4 studio-card p-4 space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-[#E5E7EB]">
            <span className="text-xs font-black text-[#17243A] uppercase tracking-wider">
              {t.navCustomers} ({customers.length})
            </span>
          </div>

          {/* Search Box */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[#788394] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={customerSearch}
              onChange={(e) => setCustomerSearch(e.target.value)}
              placeholder={t.searchCustomersPlaceholder}
              className="w-full pl-8 pr-3 py-1.5 bg-[#F5F4F0] border border-[#E5E7EB] rounded-xl text-xs font-medium text-[#202B3C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C6A66B]"
            />
          </div>

          {/* Customer List */}
          <div className="space-y-1.5 max-h-[520px] overflow-y-auto pr-1 scrollbar-thin">
            {loading ? (
              <p className="text-center py-6 text-xs text-[#788394]">{t.loading}</p>
            ) : searchedCustomers.length === 0 ? (
              <p className="text-center py-6 text-xs text-[#788394]">{t.noCustomersFound}</p>
            ) : (
              searchedCustomers.map((c) => {
                const isSelected = String(c.id) === selectedCustomerId;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedCustomerId(String(c.id))}
                    className={`w-full text-left p-3 rounded-xl transition-all border flex items-center justify-between ${
                      isSelected
                        ? 'bg-[#17243A] text-white border-[#C6A66B] shadow-sm'
                        : 'bg-[#F5F4F0] hover:bg-slate-200 border-[#E5E7EB] text-[#202B3C]'
                    }`}
                  >
                    <div className="min-w-0 pr-2">
                      <p className={`font-bold text-xs truncate ${isSelected ? 'text-[#E8D9B8]' : 'text-[#17243A]'}`}>
                        {c.name}
                      </p>
                      <p className="text-[11px] text-slate-400 font-medium truncate">
                        {c.phone || (language === 'kn' ? 'ಫೋನ್ ನಮೂದಿಸಿಲ್ಲ' : 'No phone')}
                      </p>
                    </div>
                    {isSelected && (
                      <CheckCircle2 className="w-4 h-4 text-[#C6A66B] flex-shrink-0" />
                    )}
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Right Column: Measurements Workspace (8 Cols) */}
        <div className="lg:col-span-8 space-y-4">
          
          {/* Selected Customer Header Summary */}
          {selectedCustomer ? (
            <div className="studio-card p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-l-4 border-l-[#C6A66B]">
              <div className="flex items-center space-x-3">
                <div className="w-11 h-11 rounded-xl bg-[#17243A] text-[#C6A66B] flex items-center justify-center font-bold text-base shadow-xs">
                  <User className="w-5 h-5 text-[#C6A66B]" />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <h3 className="font-extrabold text-base text-[#17243A]">
                      {selectedCustomer.name}
                    </h3>
                    <Link
                      to={`/customers/${selectedCustomer.id}`}
                      className="text-[10px] font-bold text-[#C6A66B] hover:underline"
                    >
                      {t.viewProfile} →
                    </Link>
                  </div>
                  <p className="text-xs text-[#788394] font-medium">
                    {selectedCustomer.phone || 'No phone'} {selectedCustomer.address ? `• ${selectedCustomer.address}` : ''}
                  </p>
                </div>
              </div>

              {/* Garment Tabs Filter */}
              <div className="flex space-x-1 p-1 bg-[#F5F4F0] rounded-xl border border-[#E5E7EB] self-start sm:self-auto">
                {[
                  { id: 'all', label: 'All' },
                  { id: 'blouse', label: 'Blouse' },
                  { id: 'kurti', label: 'Kurti' },
                  { id: 'trouser', label: 'Trouser' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveGarmentTab(tab.id as any)}
                    className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
                      activeGarmentTab === tab.id
                        ? 'bg-white text-[#17243A] shadow-xs'
                        : 'text-[#788394] hover:text-[#17243A]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="studio-card p-8 text-center text-[#788394] font-medium text-xs">
              Select a customer from the left to view saved digital measurements.
            </div>
          )}

          {/* Measurements Cards List */}
          {measurementsLoading ? (
            <div className="py-16 text-center text-[#788394] font-bold text-xs">
              {t.loading}
            </div>
          ) : filteredMeasurements.length === 0 ? (
            <div className="studio-card p-10 text-center space-y-3">
              <Ruler className="w-12 h-12 text-slate-300 mx-auto" />
              <div>
                <h4 className="font-bold text-sm text-[#17243A]">
                  {language === 'kn' ? 'ಯಾವುದೇ ಅಳತೆ ದಾಖಲಾಗಿಲ್ಲ' : 'No saved measurements found'}
                </h4>
                <p className="text-xs text-[#788394] mt-1 max-w-sm mx-auto">
                  {language === 'kn'
                    ? 'ಈ ಗ್ರಾಹಕರಿಗೆ ಹೊಸ ಬ್ಲೌಸ್, ಕುರ್ತಿ ಅಥವಾ ಪ್ಯಾಂಟ್ ಅಳತೆಯನ್ನು ದಾಖಲಿಸಿ.'
                    : 'Record precise garment dimensions for this customer to enable one-click autofill in future orders.'}
                </p>
              </div>
              <button
                type="button"
                onClick={handleOpenAdd}
                className="inline-flex items-center space-x-1.5 px-4 py-2 bg-[#17243A] hover:bg-[#233653] text-[#E8D9B8] rounded-xl text-xs font-bold transition-all shadow-xs"
              >
                <Plus className="w-3.5 h-3.5 text-[#C6A66B]" />
                <span>{t.newMeasurement}</span>
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredMeasurements.map((m) => {
                let parsed: Record<string, string> = {};
                try {
                  parsed = typeof m.measurements_data === 'string' ? JSON.parse(m.measurements_data) : m.measurements_data || {};
                } catch {
                  parsed = {};
                }

                const fields = getFieldsForType(m.garment_type);

                return (
                  <div
                    key={m.id}
                    className="studio-card p-5 space-y-4 border border-[#E5E7EB] hover:border-[#C6A66B]/50 transition-all shadow-xs"
                  >
                    {/* Header */}
                    <div className="flex items-center justify-between pb-3 border-b border-[#E5E7EB]">
                      <div className="flex items-center space-x-2">
                        <span className="font-black text-sm text-[#17243A] uppercase tracking-wide">
                          {m.garment_type}
                        </span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FAF5EA] text-[#C6A66B] border border-[#C6A66B]/30 uppercase">
                          Unit: {m.unit}
                        </span>
                      </div>

                      <div className="flex items-center space-x-1.5">
                        <button
                          type="button"
                          onClick={() => handleUseInOrder(m)}
                          className="px-3 py-1 bg-[#17243A] hover:bg-[#233653] text-[#E8D9B8] rounded-lg text-xs font-bold transition-all flex items-center space-x-1 shadow-xs"
                          title="Generate new order using this measurement profile"
                        >
                          <ShoppingBag className="w-3.5 h-3.5 text-[#C6A66B]" />
                          <span>{t.useThisMeasurement}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleOpenEdit(m)}
                          className="p-1.5 rounded-lg bg-[#F5F4F0] hover:bg-slate-200 text-slate-700 transition-colors"
                          title="Edit"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(m.id)}
                          className="p-1.5 rounded-lg bg-[#F5F4F0] hover:bg-rose-50 text-slate-700 hover:text-rose-600 transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Measurement Points Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
                      {fields.map((f) => {
                        const val = parsed[f.key];
                        return (
                          <div
                            key={f.key}
                            className="p-2.5 bg-[#F5F4F0] rounded-xl border border-[#E5E7EB]"
                          >
                            <span className="block text-[10px] font-bold text-[#788394] truncate">
                              {f.label}
                            </span>
                            <span className="text-sm font-black text-[#17243A] mt-0.5 block">
                              {val ? `${val} ${m.unit === 'cm' ? 'cm' : '"'}` : '—'}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    {/* Notes and Date */}
                    <div className="flex items-center justify-between pt-2 text-[11px] text-[#788394] border-t border-[#E5E7EB]">
                      <div>
                        {m.notes && (
                          <span>
                            📝 <strong className="text-[#202B3C]">{m.notes}</strong>
                          </span>
                        )}
                      </div>
                      <span className="font-medium">
                        {t.date}: {new Date(m.created_at).toLocaleDateString()}
                      </span>
                    </div>

                  </div>
                );
              })}
            </div>
          )}

          {/* Privacy Guarantee Note */}
          <div className="p-3 bg-white rounded-xl border border-[#E5E7EB] flex items-center space-x-2 text-xs text-[#788394]">
            <ShieldCheck className="w-4 h-4 text-[#C6A66B] flex-shrink-0" />
            <span>Customer measurements are strictly private and accessible only to authorized boutique staff.</span>
          </div>

        </div>

      </div>

      {/* Record / Edit Measurement Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
          <div className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-[#E5E7EB] my-8 overflow-hidden">
            
            <div className="flex items-center justify-between p-4 border-b border-[#E5E7EB] bg-[#F5F4F0]">
              <div className="flex items-center space-x-2">
                <Ruler className="w-5 h-5 text-[#C6A66B]" />
                <span className="font-extrabold text-sm text-[#17243A]">
                  {editingMeasurement ? 'Edit Measurement Profile' : `${t.newMeasurement} — ${selectedCustomer?.name}`}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1 rounded-lg hover:bg-slate-200 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveMeasurement} className="p-5 space-y-4">
              
              {/* Garment Type & Units Controls */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#202B3C] mb-1">
                    {t.selectGarmentType} *
                  </label>
                  <select
                    value={formGarmentType}
                    onChange={(e) => setFormGarmentType(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F5F4F0] border border-[#E5E7EB] rounded-xl text-xs font-bold text-[#202B3C]"
                  >
                    <option value="blouse">Blouse (ಬ್ಲೌಸ್)</option>
                    <option value="kurti">Kurti / Salwar (ಕುರ್ತಿ / ಸಲ್ವಾರ್)</option>
                    <option value="trouser">Trouser / Pant (ಪ್ಯಾಂಟ್ / ಟ್ರೌಸರ್)</option>
                    <option value="lehenga">Lehenga (ಲೆಹೆಂಗಾ)</option>
                    <option value="gown">Gown (ಗೌನ್)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#202B3C] mb-1">
                    Measurement Unit *
                  </label>
                  <div className="flex p-1 bg-[#F5F4F0] rounded-xl border border-[#E5E7EB]">
                    <button
                      type="button"
                      onClick={() => setFormUnit('inches')}
                      className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${
                        formUnit === 'inches' ? 'bg-white text-[#17243A] shadow-xs' : 'text-[#788394]'
                      }`}
                    >
                      {t.unitInches}
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormUnit('cm')}
                      className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${
                        formUnit === 'cm' ? 'bg-white text-[#17243A] shadow-xs' : 'text-[#788394]'
                      }`}
                    >
                      {t.unitCm}
                    </button>
                  </div>
                </div>
              </div>

              {/* Anatomy Input Fields */}
              <div className="pt-2">
                <span className="text-[10px] font-black uppercase tracking-wider text-[#C6A66B] block mb-2">
                  Body Dimensions ({formUnit === 'cm' ? 'cm' : 'Inches'}):
                </span>
                
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {getFieldsForType(formGarmentType).map((f) => (
                    <div key={f.key}>
                      <label className="block text-[11px] font-bold text-[#202B3C] mb-1 truncate">
                        {f.label}
                      </label>
                      <input
                        type="number"
                        step="0.25"
                        placeholder="0.00"
                        value={formData[f.key] || ''}
                        onChange={(e) => setFormData({ ...formData, [f.key]: e.target.value })}
                        className="w-full px-3 py-2 bg-[#F5F4F0] border border-[#E5E7EB] rounded-xl text-xs font-bold text-[#202B3C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C6A66B]"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-xs font-bold text-[#202B3C] mb-1">
                  Fit Notes & Special Adjustments
                </label>
                <input
                  type="text"
                  value={formNotes}
                  onChange={(e) => setFormNotes(e.target.value)}
                  placeholder="e.g. Loose armhole fit, padded cups required, deep neck"
                  className="w-full px-3 py-2 bg-[#F5F4F0] border border-[#E5E7EB] rounded-xl text-xs font-medium text-[#202B3C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C6A66B]"
                />
              </div>

              <div className="pt-2 flex space-x-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-600"
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 py-2.5 rounded-xl bg-[#17243A] hover:bg-[#233653] text-[#E8D9B8] hover:text-white text-xs font-black shadow-sm transition-all"
                >
                  {saving ? t.loading : t.confirm}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};
