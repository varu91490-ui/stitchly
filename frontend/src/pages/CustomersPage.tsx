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
  Sparkles,
  Ruler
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
      setError(err.message || 'Failed to add customer');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header and Add Button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-[#17243A] flex items-center space-x-2">
            <Users className="w-6 h-6 text-[#C6A66B]" />
            <span>{t.customersTitle}</span>
          </h2>
          <p className="text-xs text-[#788394] font-medium mt-0.5">
            {customers.length} {language === 'kn' ? 'ಗ್ರಾಹಕರು ದಾಖಲಾಗಿದ್ದಾರೆ' : 'registered studio clients'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="flex items-center space-x-1.5 px-3.5 py-2 bg-[#17243A] hover:bg-[#233653] text-[#E8D9B8] hover:text-white rounded-xl text-xs font-bold shadow-sm transition-all border border-[#C6A66B]/30 self-start sm:self-auto"
        >
          <UserPlus className="w-4 h-4 text-[#C6A66B]" />
          <span>{t.addNewCustomer}</span>
        </button>
      </div>

      {/* Search Input */}
      <div className="studio-card p-3 sm:p-4">
        <div className="relative">
          <Search className="w-4 h-4 text-[#788394] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.searchCustomersPlaceholder}
            className="w-full pl-10 pr-4 py-2 bg-[#F5F4F0] border border-[#E5E7EB] rounded-xl text-xs font-medium text-[#202B3C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C6A66B]"
          />
        </div>
      </div>

      {/* Customer Grid */}
      {loading ? (
        <div className="py-20 text-center text-[#788394] font-bold text-sm">
          {t.loading}
        </div>
      ) : customers.length === 0 ? (
        <div className="py-20 text-center studio-card p-8">
          <Users className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <p className="text-sm font-bold text-[#202B3C]">{t.noCustomersFound}</p>
          <p className="text-xs text-[#788394] mt-1">Add a new client to get started.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {customers.map((customer) => (
            <Link
              key={customer.id}
              to={`/customers/${customer.id}`}
              className="studio-card p-4 sm:p-5 hover:shadow-studio transition-all group flex flex-col justify-between border border-[#E5E7EB] hover:border-[#C6A66B]/50 block"
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-[#17243A] text-[#C6A66B] flex items-center justify-center font-black text-sm flex-shrink-0">
                      {customer.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-extrabold text-sm text-[#17243A] group-hover:text-[#C6A66B] transition-colors truncate">
                        {customer.name}
                      </h3>
                      <div className="flex items-center space-x-1 text-xs text-[#788394] font-medium mt-0.5">
                        <Phone className="w-3 h-3 text-slate-400" />
                        <span>{customer.phone || 'No phone'}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {customer.address && (
                  <div className="flex items-center space-x-1.5 text-xs text-[#788394] pl-1">
                    <MapPin className="w-3 h-3 text-[#C6A66B] flex-shrink-0" />
                    <span className="truncate">{customer.address}</span>
                  </div>
                )}
              </div>

              {/* Balances & Orders Summary */}
              <div className="mt-4 pt-3 border-t border-[#E5E7EB] flex items-center justify-between text-xs">
                <div>
                  <span className="text-[10px] text-[#788394] font-bold uppercase block">
                    {customer.orders_count || 0} Orders
                  </span>
                  <span className="font-bold text-[#17243A]">
                    ₹{customer.total_order_value || 0}
                  </span>
                </div>

                <div className="text-right flex items-center space-x-2">
                  <div>
                    <span className="text-[10px] text-[#788394] font-bold uppercase block">
                      Balance
                    </span>
                    <span className={`font-black ${customer.outstanding_balance > 0 ? 'text-[#C6A66B]' : 'text-emerald-700'}`}>
                      {customer.outstanding_balance > 0 ? `₹${customer.outstanding_balance}` : 'Clear'}
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#17243A] group-hover:translate-x-0.5 transition-all" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Add Customer Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs">
          <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-[#E5E7EB] overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-[#E5E7EB] bg-[#F5F4F0]">
              <span className="font-extrabold text-sm text-[#17243A]">{t.addNewCustomer}</span>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="p-1 rounded-lg hover:bg-slate-200 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateCustomer} className="p-5 space-y-4">
              {error && (
                <div className="p-2.5 rounded-xl bg-red-50 text-red-700 text-xs font-bold border border-red-200">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-[#202B3C] mb-1">
                  {t.customerName} *
                </label>
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  required
                  placeholder="e.g. Priyanka Hegde"
                  className="w-full px-3 py-2 bg-[#F5F4F0] border border-[#E5E7EB] rounded-xl text-xs font-medium text-[#202B3C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C6A66B]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#202B3C] mb-1">
                  {t.customerPhone}
                </label>
                <input
                  type="tel"
                  value={newPhone}
                  onChange={(e) => setNewPhone(e.target.value)}
                  placeholder="e.g. 9876543210"
                  className="w-full px-3 py-2 bg-[#F5F4F0] border border-[#E5E7EB] rounded-xl text-xs font-medium text-[#202B3C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C6A66B]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#202B3C] mb-1">
                  {t.customerAddress}
                </label>
                <input
                  type="text"
                  value={newAddress}
                  onChange={(e) => setNewAddress(e.target.value)}
                  placeholder="e.g. Malleshwaram, Bengaluru"
                  className="w-full px-3 py-2 bg-[#F5F4F0] border border-[#E5E7EB] rounded-xl text-xs font-medium text-[#202B3C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C6A66B]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#202B3C] mb-1">
                  Notes
                </label>
                <textarea
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  rows={2}
                  placeholder="Fit preferences, preferred delivery timings..."
                  className="w-full px-3 py-2 bg-[#F5F4F0] border border-[#E5E7EB] rounded-xl text-xs font-medium text-[#202B3C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C6A66B]"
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
                  className="flex-1 py-2.5 rounded-xl bg-[#17243A] hover:bg-[#233653] text-[#E8D9B8] hover:text-white text-xs font-black shadow-sm transition-all"
                >
                  {submitting ? t.loading : t.confirm}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
