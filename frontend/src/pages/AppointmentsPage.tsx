import React, { useState, useEffect } from 'react';
import { appointmentService } from '../services/appointments';
import { customerService } from '../services/customers';
import { Appointment, Customer } from '../types';
import { useTranslation } from '../i18n/LanguageContext';
import {
  Calendar,
  Clock,
  Plus,
  CheckCircle2,
  X,
  User,
  Scissors,
  Truck,
  Sparkles,
  Phone
} from 'lucide-react';

export const AppointmentsPage: React.FC = () => {
  const { t, language } = useTranslation();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Modal
  const [showModal, setShowModal] = useState<boolean>(false);
  const [customerId, setCustomerId] = useState<number | ''>('');
  const [apptType, setApptType] = useState<string>('TRIAL_FITTING');
  const [scheduledAt, setScheduledAt] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const loadData = async () => {
    try {
      setLoading(true);
      const [appts, custs] = await Promise.all([
        appointmentService.getAppointments(),
        customerService.list(),
      ]);
      setAppointments(appts);
      setCustomers(custs);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreateAppointment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerId || !scheduledAt) {
      setError('Please select customer and scheduled time');
      return;
    }
    setSubmitting(true);
    setError(null);

    try {
      await appointmentService.createAppointment({
        customer_id: Number(customerId),
        appointment_type: apptType,
        scheduled_at: new Date(scheduledAt).toISOString(),
        notes: notes || undefined,
      });
      setShowModal(false);
      setCustomerId('');
      setScheduledAt('');
      setNotes('');
      loadData();
    } catch (err: any) {
      setError(err.message || 'Failed to schedule appointment');
    } finally {
      setSubmitting(false);
    }
  };

  const handleStatusChange = async (id: number, newStatus: string) => {
    try {
      await appointmentService.updateAppointment(id, { status: newStatus });
      loadData();
    } catch (err) {
      console.error(err);
    }
  };

  const getStatusBadge = (status: string) => {
    const s = status.toUpperCase();
    if (s === 'COMPLETED') {
      return { label: 'Completed', bg: 'bg-emerald-50 text-emerald-800 border-emerald-300' };
    }
    if (s === 'CANCELLED') {
      return { label: 'Cancelled', bg: 'bg-rose-50 text-rose-700 border-rose-200' };
    }
    return { label: 'Scheduled', bg: 'bg-amber-50 text-amber-900 border-amber-300' };
  };

  const getTypeIcon = (type: string) => {
    if (type.includes('TRIAL')) return <Scissors className="w-4 h-4 text-[#C6A66B]" />;
    if (type.includes('DELIVERY')) return <Truck className="w-4 h-4 text-emerald-600" />;
    return <Calendar className="w-4 h-4 text-[#17243A]" />;
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300 max-w-4xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-[#17243A] flex items-center space-x-2">
            <Calendar className="w-6 h-6 text-[#C6A66B]" />
            <span>{t.appointmentsTitle}</span>
          </h2>
          <p className="text-xs text-[#788394] font-medium mt-0.5">
            {language === 'kn'
              ? 'ಗ್ರಾಹಕರ ಟ್ರಯಲ್ ಫಿಟ್ಟಿಂಗ್ ಹಾಗೂ ಮಾದರಿ ಪರೀಕ್ಷೆಯ ಭೇಟಿಗಳ ವೇಳಾಪಟ್ಟಿ'
              : 'Trial fittings, bespoke consultations, and pickup appointment calendar'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="flex items-center space-x-1.5 px-3.5 py-2 bg-[#17243A] hover:bg-[#233653] text-[#E8D9B8] hover:text-white rounded-xl text-xs font-bold shadow-sm transition-all border border-[#C6A66B]/30 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4 text-[#C6A66B]" />
          <span>{t.bookAppointment}</span>
        </button>
      </div>

      {/* Appointments List */}
      {loading ? (
        <div className="py-20 text-center text-[#788394] font-bold text-sm">
          {t.loading}
        </div>
      ) : appointments.length === 0 ? (
        <div className="py-20 text-center studio-card p-8">
          <Calendar className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <p className="text-sm font-bold text-[#202B3C]">{t.noAppointmentsFound}</p>
          <p className="text-xs text-[#788394] mt-1">Book a new trial fitting appointment with a client.</p>
        </div>
      ) : (
        <div className="space-y-3.5">
          {appointments.map((appt) => {
            const badge = getStatusBadge(appt.status);
            return (
              <div
                key={appt.id}
                className="studio-card p-4 sm:p-5 hover:shadow-studio transition-all border border-[#E5E7EB] hover:border-[#C6A66B]/50 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center space-x-2">
                    <span className="p-1.5 rounded-lg bg-[#FAF5EA] border border-[#C6A66B]/30">
                      {getTypeIcon(appt.appointment_type)}
                    </span>
                    <span className="font-mono text-xs font-bold text-[#17243A]">
                      {appt.appointment_type.replace('_', ' ')}
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.2 rounded border ${badge.bg}`}>
                      {badge.label}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-extrabold text-sm text-[#17243A]">
                      {appt.customer_name || 'Boutique Client'}
                    </h3>
                    <p className="text-xs text-[#788394] flex items-center space-x-2 mt-0.5">
                      <Clock className="w-3.5 h-3.5 text-[#C6A66B]" />
                      <span>{new Date(appt.scheduled_at).toLocaleString()}</span>
                    </p>
                  </div>

                  {appt.notes && (
                    <p className="text-xs text-slate-500 italic">
                      Notes: {appt.notes}
                    </p>
                  )}
                </div>

                {/* Status Switchers */}
                <div className="flex items-center space-x-2 pt-2 md:pt-0 border-t md:border-t-0 border-[#E5E7EB]">
                  {appt.status !== 'COMPLETED' && (
                    <button
                      type="button"
                      onClick={() => handleStatusChange(appt.id, 'COMPLETED')}
                      className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-xs flex items-center space-x-1"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Mark Completed</span>
                    </button>
                  )}

                  {appt.status !== 'CANCELLED' && appt.status !== 'COMPLETED' && (
                    <button
                      type="button"
                      onClick={() => handleStatusChange(appt.id, 'CANCELLED')}
                      className="px-3 py-1.5 bg-[#F5F4F0] hover:bg-rose-50 text-slate-600 hover:text-rose-600 rounded-xl text-xs font-bold border border-[#E5E7EB]"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Book Appointment Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs">
          <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-[#E5E7EB] overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-[#E5E7EB] bg-[#F5F4F0]">
              <span className="font-extrabold text-sm text-[#17243A]">{t.bookAppointment}</span>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="p-1 rounded-lg hover:bg-slate-200 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateAppointment} className="p-5 space-y-4">
              {error && (
                <div className="p-2.5 rounded-xl bg-red-50 text-red-700 text-xs font-bold border border-red-200">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-[#202B3C] mb-1">
                  Customer *
                </label>
                <select
                  value={customerId}
                  onChange={(e) => setCustomerId(e.target.value ? Number(e.target.value) : '')}
                  required
                  className="w-full px-3 py-2 bg-[#F5F4F0] border border-[#E5E7EB] rounded-xl text-xs font-bold text-[#202B3C]"
                >
                  <option value="">-- Select Customer --</option>
                  {customers.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} {c.phone ? `(${c.phone})` : ''}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#202B3C] mb-1">
                  Appointment Type *
                </label>
                <select
                  value={apptType}
                  onChange={(e) => setApptType(e.target.value)}
                  className="w-full px-3 py-2 bg-[#F5F4F0] border border-[#E5E7EB] rounded-xl text-xs font-bold text-[#202B3C]"
                >
                  <option value="TRIAL_FITTING">Trial Fitting (ಟ್ರಯಲ್ ಫಿಟ್ಟಿಂಗ್)</option>
                  <option value="MEASUREMENT">Body Measurement (ಅಳತೆ ಪಡೆಯುವುದು)</option>
                  <option value="CONSULTATION">Design Consultation (ವಿನ್ಯಾಸ ಸಮಾಲೋಚನೆ)</option>
                  <option value="DELIVERY">Final Pickup / Delivery (ವಸ್ತ್ರ ವಿತರಣೆ)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#202B3C] mb-1">
                  Date & Time *
                </label>
                <input
                  type="datetime-local"
                  value={scheduledAt}
                  onChange={(e) => setScheduledAt(e.target.value)}
                  required
                  className="w-full px-3 py-2 bg-[#F5F4F0] border border-[#E5E7EB] rounded-xl text-xs font-bold text-[#17243A]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#202B3C] mb-1">
                  Notes / Special Instructions
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Bring bridal footwear for hemline test"
                  className="w-full px-3 py-2 bg-[#F5F4F0] border border-[#E5E7EB] rounded-xl text-xs font-medium text-[#202B3C]"
                />
              </div>

              <div className="pt-2 flex space-x-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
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
