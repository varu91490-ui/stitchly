import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { customerService } from '../services/customers';
import { Customer } from '../types';
import { useTranslation } from '../i18n/LanguageContext';
import {
  Users,
  Search,
  UserPlus,
  Phone,
  IndianRupee,
  ArrowRight,
  X,
  MapPin,
  Sparkles
} from 'lucide-react';

export const CustomersPage: React.FC = () => {
  const { t, language } = useTranslation();

  const [customers, setCustomers] = useState<Customer[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);

  // Add Customer Modal
  const [showAddModal, setShowAddModal] = useState<boolean>(false);
  const [newName, setNewName] = useState<string>('');
  const [newPhone, setNewPhone] = useState<string>('');
  const [newAddress, setNewAddress] = useState<string>('');
  const [newNotes, setNewNotes] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchCustomers = async (q: string = '') => {
    try {
      setLoading(true);
      const data = await customerService.list(q);
      setCustomers(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers(searchQuery);
  }, [searchQuery]);

  const handleCreateCustomer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) {
      setError(language === 'kn' ? 'ಗ್ರಾಹಕರ ಹೆಸರು ಕಡ್ಡಾಯವಾಗಿದೆ' : 'Customer name is required');
      return;
    }
    setSubmitting(true);
    setError(null);

    try {
      await customerService.create(
        newName.trim(),
        newPhone.trim() || undefined,
        newNotes.trim() || undefined,
        newAddress.trim() || undefined
      );
      setShowAddModal(false);
      setNewName('');
      setNewPhone('');
      setNewAddress('');
      setNewNotes('');
      fetchCustomers(searchQuery);
    } catch (err: any) {
      setError(err.message || 'ಗ್ರಾಹಕರನ್ನು ಸೇರಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-4 animate-fadeIn">
      
      {/* Header and Add Button */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-[#29213D] flex items-center space-x-2">
            <Users className="w-6 h-6 text-[#7653C9]" />
            <span>{t.customersTitle}</span>
          </h2>
          <p className="text-xs text-slate-500 font-semibold">
            {customers.length} {language === 'kn' ? 'ಗ್ರಾಹಕರು' : language === 'hi' ? 'ग्राहक' : 'clients'}
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2.5 bg-[#7653C9] hover:bg-[#603FA8] text-white rounded-2xl font-black text-xs sm:text-sm shadow-royal flex items-center space-x-1.5 transition-all active:scale-95"
        >
          <UserPlus className="w-4 h-4" />
          <span>{t.addNewCustomer}</span>
        </button>
      </div>

      {/* Search Input */}
      <div className="relative">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={t.searchCustomersPlaceholder}
          className="w-full pl-11 pr-4 py-3 bg-white border border-[#DDD0FF] rounded-2xl text-sm font-semibold text-[#29213D] focus:outline-none focus:ring-2 focus:ring-[#7653C9] shadow-sm"
        />
        <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
      </div>

      {/* Customer List Cards */}
      {loading ? (
        <div className="py-12 text-center text-slate-400 font-bold">{t.loading}</div>
      ) : customers.length === 0 ? (
        <div className="royal-card p-8 text-center shadow-royal space-y-3">
          <p className="text-slate-500 font-bold">{t.noCustomersFound}</p>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2 bg-[#7653C9] text-white rounded-xl text-xs font-bold inline-flex items-center space-x-1"
          >
            <UserPlus className="w-4 h-4" />
            <span>{t.addNewCustomer}</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {customers.map((c) => (
            <Link
              key={c.id}
              to={`/customers/${c.id}`}
              className="royal-card p-4 hover:border-[#7653C9]/40 shadow-royal transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start">
                  <div className="min-w-0 pr-2">
                    <h3 className="font-black text-base text-[#29213D] truncate">{c.name}</h3>
                    <div className="flex flex-col space-y-0.5 mt-1">
                      {c.phone && (
                        <p className="text-xs text-slate-500 font-medium flex items-center space-x-1">
                          <Phone className="w-3.5 h-3.5 text-[#7653C9]" />
                          <span>{c.phone}</span>
                        </p>
                      )}
                      {c.address && (
                        <p className="text-xs text-slate-500 font-medium flex items-center space-x-1 truncate">
                          <MapPin className="w-3.5 h-3.5 text-[#7653C9] flex-shrink-0" />
                          <span className="truncate">{c.address}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#DDD0FF]/40 text-[#7653C9] border border-[#DDD0FF] flex-shrink-0">
                    {c.orders_count} {language === 'kn' ? 'ಆರ್ಡರ್‌ಗಳು' : language === 'hi' ? 'ऑर्डर' : 'orders'}
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-center mt-3 pt-2.5 border-t border-[#DDD0FF]/40 text-xs">
                <div>
                  <span className="text-[11px] text-slate-400 block">{t.balanceDue}</span>
                  <span className={`font-black text-sm ${c.outstanding_balance > 0 ? 'text-rose-600' : 'text-emerald-700'}`}>
                    ₹{c.outstanding_balance}
                  </span>
                </div>
                <div className="flex items-center text-xs font-bold text-[#7653C9]">
                  <span>{language === 'kn' ? 'ವಿವರ' : language === 'hi' ? 'विवरण' : 'Details'}</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Add Customer Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#29213D]/60 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-md bg-white rounded-3xl shadow-royal-lg p-6 border border-[#DDD0FF] space-y-4">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="text-base sm:text-lg font-black text-[#29213D] flex items-center space-x-2">
                <UserPlus className="w-5 h-5 text-[#7653C9]" />
                <span>{t.addNewCustomer}</span>
              </h3>
              <button onClick={() => setShowAddModal(false)} className="p-1 rounded-full hover:bg-slate-100">
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>

            {error && (
              <div className="p-3 bg-red-50 text-red-700 text-xs rounded-xl font-medium border border-red-200">
                {error}
              </div>
            )}

            <form onSubmit={handleCreateCustomer} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-[#29213D] mb-1">
                  {t.customerName} *
                </label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="e.g. Priyanka Hegde"
                  className="w-full px-3 py-2 bg-[#F7F4FF] border border-[#DDD0FF] rounded-xl text-sm font-semibold text-[#29213D] focus:ring-2 focus:ring-[#7653C9]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#29213D] mb-1">
                  {t.customerPhone}
                </label>
                <input
                  type="tel"
                  value={newPhone}
                  onChange={(e) => setNewPhone(e.target.value)}
                  placeholder="9876543210"
                  className="w-full px-3 py-2 bg-[#F7F4FF] border border-[#DDD0FF] rounded-xl text-sm font-semibold text-[#29213D] focus:ring-2 focus:ring-[#7653C9]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#29213D] mb-1">
                  {t.customerAddress}
                </label>
                <input
                  type="text"
                  value={newAddress}
                  onChange={(e) => setNewAddress(e.target.value)}
                  placeholder="e.g. 4th Block, Jayanagar, Bengaluru"
                  className="w-full px-3 py-2 bg-[#F7F4FF] border border-[#DDD0FF] rounded-xl text-sm font-semibold text-[#29213D] focus:ring-2 focus:ring-[#7653C9]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#29213D] mb-1">
                  {t.specialInstructions}
                </label>
                <textarea
                  rows={2}
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  placeholder="Special preferences or notes..."
                  className="w-full px-3 py-2 bg-[#F7F4FF] border border-[#DDD0FF] rounded-xl text-xs font-medium text-[#29213D] focus:ring-2 focus:ring-[#7653C9]"
                />
              </div>

              <div className="pt-2 flex space-x-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-600"
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 py-2.5 rounded-xl bg-[#7653C9] hover:bg-[#603FA8] text-white text-xs font-black shadow-royal transition-all"
                >
                  {submitting ? t.loading : t.save}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
