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
  Sparkles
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
      setError(err.message || 'Failed to book appointment');
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdateStatus = async (id: number, status: string) => {
    try {
      await appointmentService.updateAppointment(id, { status });
      loadData();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-4 animate-fadeIn">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-[#29213D] flex items-center space-x-2">
            <Calendar className="w-6 h-6 text-[#7653C9]" />
            <span>{t.appointmentsTitle}</span>
          </h2>
          <p className="text-xs text-slate-500 font-semibold">{t.appTagline}</p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2.5 bg-[#7653C9] hover:bg-[#603FA8] text-white rounded-2xl font-black text-xs sm:text-sm shadow-royal flex items-center space-x-1.5 transition-all active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>{t.bookAppointment}</span>
        </button>
      </div>

      {/* Appointments List */}
      {loading ? (
        <div className="py-12 text-center text-slate-400 font-bold">{t.loading}</div>
      ) : appointments.length === 0 ? (
        <div className="royal-card p-8 text-center shadow-royal space-y-3">
          <p className="text-slate-500 font-bold">No appointments scheduled.</p>
          <button
            onClick={() => setShowModal(true)}
            className="px-4 py-2 bg-[#7653C9] text-white rounded-xl text-xs font-bold inline-flex items-center space-x-1"
          >
            <Plus className="w-4 h-4" />
            <span>{t.bookAppointment}</span>
          </button>
        </div>
      ) : (
        <div className="space-y-2.5">
          {appointments.map((a) => (
            <div
              key={a.id}
              className="royal-card p-4 hover:border-[#7653C9]/40 shadow-royal transition-all flex flex-col sm:flex-row justify-between sm:items-center gap-2"
            >
              <div>
                <div className="flex items-center space-x-2">
                  <h3 className="font-black text-base text-[#29213D]">{a.customer_name}</h3>
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#DDD0FF]/40 text-[#7653C9] border border-[#DDD0FF]">
                    {a.appointment_type.replace('_', ' ')}
                  </span>
                </div>

                <div className="flex items-center space-x-3 text-xs text-slate-500 mt-1">
                  <span className="flex items-center space-x-1 font-semibold text-[#7653C9]">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{new Date(a.scheduled_at).toLocaleString(language === 'kn' ? 'kn-IN' : 'en-IN')}</span>
                  </span>
                  {a.notes && <span className="italic truncate max-w-xs">"{a.notes}"</span>}
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                  a.status === 'COMPLETED'
                    ? 'bg-emerald-100 text-emerald-800'
                    : a.status === 'CANCELLED'
                    ? 'bg-slate-100 text-slate-600'
                    : 'bg-amber-100 text-amber-900'
                }`}>
                  {a.status}
                </span>

                {a.status !== 'COMPLETED' && a.status !== 'CANCELLED' && (
                  <button
                    type="button"
                    onClick={() => handleUpdateStatus(a.id, 'COMPLETED')}
                    className="p-1.5 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors"
                    title="Mark Completed"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Booking Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#29213D]/60 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-md bg-white rounded-3xl shadow-royal-lg p-6 border border-[#DDD0FF] space-y-4">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="text-base sm:text-lg font-black text-[#29213D] flex items-center space-x-2">
                <Calendar className="w-5 h-5 text-[#7653C9]" />
                <span>{t.bookAppointment}</span>
              </h3>
              <button onClick={() => setShowModal(false)} className="p-1 rounded-full hover:bg-slate-100">
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>

            {error && (
              <div className="p-3 bg-red-50 text-red-700 text-xs rounded-xl font-medium border border-red-200">
                {error}
              </div>
            )}

            <form onSubmit={handleCreateAppointment} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-[#29213D] mb-1">
                  {t.customerName} *
                </label>
                <select
                  required
                  value={customerId}
                  onChange={(e) => setCustomerId(e.target.value ? Number(e.target.value) : '')}
                  className="w-full px-3 py-2 bg-[#F7F4FF] border border-[#DDD0FF] rounded-xl text-sm font-semibold text-[#29213D] focus:ring-2 focus:ring-[#7653C9]"
                >
                  <option value="">-- Select Client --</option>
                  {customers.map((c) => (
                    <option key={c.id} value={c.id}>{c.name} {c.phone ? `(${c.phone})` : ''}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#29213D] mb-1">
                  {t.appointmentType}
                </label>
                <select
                  value={apptType}
                  onChange={(e) => setApptType(e.target.value)}
                  className="w-full px-3 py-2 bg-[#F7F4FF] border border-[#DDD0FF] rounded-xl text-sm font-semibold text-[#29213D] focus:ring-2 focus:ring-[#7653C9]"
                >
                  <option value="TRIAL_FITTING">{t.trialFitting}</option>
                  <option value="MEASUREMENT">{t.measurementSession}</option>
                  <option value="DELIVERY">{t.deliveryPickup}</option>
                  <option value="CONSULTATION">Bridal Styling Consultation</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#29213D] mb-1">
                  {t.scheduledDate} *
                </label>
                <input
                  type="datetime-local"
                  required
                  value={scheduledAt}
                  onChange={(e) => setScheduledAt(e.target.value)}
                  className="w-full px-3 py-2 bg-[#F7F4FF] border border-[#DDD0FF] rounded-xl text-sm font-semibold text-[#29213D] focus:ring-2 focus:ring-[#7653C9]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#29213D] mb-1">
                  Notes
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Try with wedding silk saree drape"
                  className="w-full px-3 py-2 bg-[#F7F4FF] border border-[#DDD0FF] rounded-xl text-xs font-medium text-[#29213D] focus:ring-2 focus:ring-[#7653C9]"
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
                  className="flex-1 py-2.5 rounded-xl bg-[#7653C9] hover:bg-[#603FA8] text-white text-xs font-black shadow-royal transition-all"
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
