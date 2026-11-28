import React, { useState, useEffect } from 'react';
import { X, Ruler, Save, Trash2, CheckCircle2 } from 'lucide-react';
import { useTranslation } from '../i18n/LanguageContext';
import { measurementService } from '../services/measurements';
import { Measurement } from '../types';

interface MeasurementModalProps {
  isOpen: boolean;
  onClose: () => void;
  customerId: number;
  customerName?: string;
  initialMeasurement?: Measurement | null;
  onSaved: (saved: Measurement) => void;
}

export const MeasurementModal: React.FC<MeasurementModalProps> = ({
  isOpen,
  onClose,
  customerId,
  customerName,
  initialMeasurement,
  onSaved,
}) => {
  const { t, language } = useTranslation();

  const [garmentType, setGarmentType] = useState<string>('blouse');
  const [title, setTitle] = useState<string>('');
  const [unit, setUnit] = useState<string>('inches');
  const [notes, setNotes] = useState<string>('');
  const [saving, setSaving] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Field values
  const [values, setValues] = useState<Record<string, string>>({
    chest: '',
    waist: '',
    hips: '',
    length: '',
    shoulder: '',
    front_neck: '',
    back_neck: '',
    sleeve_length: '',
    sleeve_round: '',
    armhole: '',
    cross_back: '',
    inseam: '',
    outseam: '',
    thigh: '',
    bottom_flare: '',
  });

  useEffect(() => {
    if (initialMeasurement) {
      setGarmentType(initialMeasurement.garment_type.toLowerCase());
      setTitle(initialMeasurement.title || '');
      setUnit(initialMeasurement.unit || 'inches');
      setNotes(initialMeasurement.notes || '');
      try {
        const parsed = JSON.parse(initialMeasurement.measurements_data);
        const strValues: Record<string, string> = {};
        for (const [k, v] of Object.entries(parsed)) {
          strValues[k] = v != null ? String(v) : '';
        }
        setValues((prev) => ({ ...prev, ...strValues }));
      } catch {
        // Not JSON
      }
    } else {
      setTitle('');
      setNotes('');
      setValues({
        chest: '',
        waist: '',
        hips: '',
        length: '',
        shoulder: '',
        front_neck: '',
        back_neck: '',
        sleeve_length: '',
        sleeve_round: '',
        armhole: '',
        cross_back: '',
        inseam: '',
        outseam: '',
        thigh: '',
        bottom_flare: '',
      });
    }
  }, [initialMeasurement, isOpen]);

  if (!isOpen) return null;

  const handleFieldChange = (key: string, val: string) => {
    setValues((prev) => ({ ...prev, [key]: val }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    try {
      // Filter out empty values
      const cleanValues: Record<string, number | string> = {};
      for (const [k, v] of Object.entries(values)) {
        if (v && v.trim() !== '') {
          const num = parseFloat(v.trim());
          cleanValues[k] = isNaN(num) ? v.trim() : num;
        }
      }

      const payload = {
        customer_id: customerId,
        garment_type: garmentType,
        title: title.trim() || undefined,
        measurements_data: JSON.stringify(cleanValues),
        unit,
        notes: notes.trim() || undefined,
      };

      let result: Measurement;
      if (initialMeasurement?.id) {
        result = await measurementService.update(initialMeasurement.id, payload);
      } else {
        result = await measurementService.create(payload);
      }

      onSaved(result);
      onClose();
    } catch (err: any) {
      setError(err.message || 'ಅಳತೆ ಉಳಿಸಲು ಸಾಧ್ಯವಾಗಿಲ್ಲ');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#29213D]/60 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-royal-lg border border-[#DDD0FF] max-h-[90vh] flex flex-col my-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-[#DDD0FF]/60 bg-[#F7F4FF] rounded-t-3xl">
          <div className="flex items-center space-x-2.5">
            <div className="w-10 h-10 rounded-2xl bg-[#7653C9] text-white flex items-center justify-center shadow-royal">
              <Ruler className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-[#29213D]">
                {initialMeasurement ? t.edit : t.newMeasurement}
              </h2>
              <p className="text-xs text-[#7653C9] font-semibold">
                {customerName ? `${customerName} (${t.customerName})` : t.measurementsTitle}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-slate-200 text-slate-500 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <form onSubmit={handleSave} className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-4">
          {error && (
            <div className="p-3 bg-red-50 text-red-700 text-xs sm:text-sm rounded-xl font-medium border border-red-200">
              {error}
            </div>
          )}

          {/* Garment Selector & Unit Selector */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#29213D] mb-1">
                {t.selectGarmentType}
              </label>
              <select
                value={garmentType}
                onChange={(e) => setGarmentType(e.target.value)}
                className="w-full px-3 py-2 bg-[#F7F4FF] border border-[#DDD0FF] rounded-xl text-sm font-semibold text-[#29213D] focus:ring-2 focus:ring-[#7653C9]"
              >
                <option value="blouse">{t.garmentBlouse}</option>
                <option value="kurti">{t.garmentKurti}</option>
                <option value="churidar">{t.garmentChuridar}</option>
                <option value="lehenga">{t.garmentLehenga}</option>
                <option value="pant">{t.garmentPant}</option>
                <option value="shirt">{t.garmentShirt}</option>
                <option value="suit">{t.garmentSuit}</option>
                <option value="other">{t.garmentOther}</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#29213D] mb-1">
                {t.measurementUnit}
              </label>
              <div className="flex bg-[#F7F4FF] rounded-xl p-1 border border-[#DDD0FF]">
                <button
                  type="button"
                  onClick={() => setUnit('inches')}
                  className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${
                    unit === 'inches' ? 'bg-[#7653C9] text-white shadow-sm' : 'text-slate-500'
                  }`}
                >
                  {t.inches}
                </button>
                <button
                  type="button"
                  onClick={() => setUnit('cm')}
                  className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${
                    unit === 'cm' ? 'bg-[#7653C9] text-white shadow-sm' : 'text-slate-500'
                  }`}
                >
                  {t.cm}
                </button>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#29213D] mb-1">
              {language === 'kn' ? 'ಅಳತೆಯ ಶೀರ್ಷಿಕೆ (ಐಚ್ಛಿಕ)' : language === 'hi' ? 'नाप का शीर्षक (वैकल्पिक)' : 'Profile Title (Optional)'}
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Wedding Silk Blouse Fit / Regular Fit"
              className="w-full px-3 py-2 bg-[#F7F4FF] border border-[#DDD0FF] rounded-xl text-sm font-semibold text-[#29213D] focus:ring-2 focus:ring-[#7653C9]"
            />
          </div>

          {/* Dynamic Garment Field Inputs */}
          <div className="pt-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#7653C9] mb-2">
              {language === 'kn' ? 'ಅಳತೆಯ ವಿವರಗಳು' : language === 'hi' ? 'नाप विवरण' : 'Measurement Dimensions'} ({unit})
            </h3>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {/* Common dimensions */}
              {(garmentType === 'blouse' || garmentType === 'kurti' || garmentType === 'churidar' || garmentType === 'shirt' || garmentType === 'suit' || garmentType === 'other') && (
                <>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 truncate mb-0.5">{t.chestBust}</label>
                    <input
                      type="number"
                      step="0.1"
                      value={values.chest}
                      onChange={(e) => handleFieldChange('chest', e.target.value)}
                      placeholder="36"
                      className="w-full px-2.5 py-1.5 bg-[#F7F4FF] border border-[#DDD0FF] rounded-xl text-sm font-bold text-[#29213D] focus:ring-2 focus:ring-[#7653C9]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 truncate mb-0.5">{t.waist}</label>
                    <input
                      type="number"
                      step="0.1"
                      value={values.waist}
                      onChange={(e) => handleFieldChange('waist', e.target.value)}
                      placeholder="30"
                      className="w-full px-2.5 py-1.5 bg-[#F7F4FF] border border-[#DDD0FF] rounded-xl text-sm font-bold text-[#29213D] focus:ring-2 focus:ring-[#7653C9]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 truncate mb-0.5">{t.length}</label>
                    <input
                      type="number"
                      step="0.1"
                      value={values.length}
                      onChange={(e) => handleFieldChange('length', e.target.value)}
                      placeholder="14.5"
                      className="w-full px-2.5 py-1.5 bg-[#F7F4FF] border border-[#DDD0FF] rounded-xl text-sm font-bold text-[#29213D] focus:ring-2 focus:ring-[#7653C9]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 truncate mb-0.5">{t.shoulder}</label>
                    <input
                      type="number"
                      step="0.1"
                      value={values.shoulder}
                      onChange={(e) => handleFieldChange('shoulder', e.target.value)}
                      placeholder="14"
                      className="w-full px-2.5 py-1.5 bg-[#F7F4FF] border border-[#DDD0FF] rounded-xl text-sm font-bold text-[#29213D] focus:ring-2 focus:ring-[#7653C9]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 truncate mb-0.5">{t.frontNeckDepth}</label>
                    <input
                      type="number"
                      step="0.1"
                      value={values.front_neck}
                      onChange={(e) => handleFieldChange('front_neck', e.target.value)}
                      placeholder="7"
                      className="w-full px-2.5 py-1.5 bg-[#F7F4FF] border border-[#DDD0FF] rounded-xl text-sm font-bold text-[#29213D] focus:ring-2 focus:ring-[#7653C9]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 truncate mb-0.5">{t.backNeckDepth}</label>
                    <input
                      type="number"
                      step="0.1"
                      value={values.back_neck}
                      onChange={(e) => handleFieldChange('back_neck', e.target.value)}
                      placeholder="9"
                      className="w-full px-2.5 py-1.5 bg-[#F7F4FF] border border-[#DDD0FF] rounded-xl text-sm font-bold text-[#29213D] focus:ring-2 focus:ring-[#7653C9]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 truncate mb-0.5">{t.sleeveLength}</label>
                    <input
                      type="number"
                      step="0.1"
                      value={values.sleeve_length}
                      onChange={(e) => handleFieldChange('sleeve_length', e.target.value)}
                      placeholder="10"
                      className="w-full px-2.5 py-1.5 bg-[#F7F4FF] border border-[#DDD0FF] rounded-xl text-sm font-bold text-[#29213D] focus:ring-2 focus:ring-[#7653C9]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 truncate mb-0.5">{t.sleeveRound}</label>
                    <input
                      type="number"
                      step="0.1"
                      value={values.sleeve_round}
                      onChange={(e) => handleFieldChange('sleeve_round', e.target.value)}
                      placeholder="12"
                      className="w-full px-2.5 py-1.5 bg-[#F7F4FF] border border-[#DDD0FF] rounded-xl text-sm font-bold text-[#29213D] focus:ring-2 focus:ring-[#7653C9]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 truncate mb-0.5">{t.armhole}</label>
                    <input
                      type="number"
                      step="0.1"
                      value={values.armhole}
                      onChange={(e) => handleFieldChange('armhole', e.target.value)}
                      placeholder="16"
                      className="w-full px-2.5 py-1.5 bg-[#F7F4FF] border border-[#DDD0FF] rounded-xl text-sm font-bold text-[#29213D] focus:ring-2 focus:ring-[#7653C9]"
                    />
                  </div>
                </>
              )}

              {/* Kurti / Salwar / Dress specific */}
              {(garmentType === 'kurti' || garmentType === 'churidar' || garmentType === 'lehenga') && (
                <>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 truncate mb-0.5">{t.hips}</label>
                    <input
                      type="number"
                      step="0.1"
                      value={values.hips}
                      onChange={(e) => handleFieldChange('hips', e.target.value)}
                      placeholder="38"
                      className="w-full px-2.5 py-1.5 bg-[#F7F4FF] border border-[#DDD0FF] rounded-xl text-sm font-bold text-[#29213D] focus:ring-2 focus:ring-[#7653C9]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 truncate mb-0.5">{t.bottomFlare}</label>
                    <input
                      type="number"
                      step="0.1"
                      value={values.bottom_flare}
                      onChange={(e) => handleFieldChange('bottom_flare', e.target.value)}
                      placeholder="24"
                      className="w-full px-2.5 py-1.5 bg-[#F7F4FF] border border-[#DDD0FF] rounded-xl text-sm font-bold text-[#29213D] focus:ring-2 focus:ring-[#7653C9]"
                    />
                  </div>
                </>
              )}

              {/* Trouser / Pant specific */}
              {(garmentType === 'pant') && (
                <>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 truncate mb-0.5">{t.waist}</label>
                    <input
                      type="number"
                      step="0.1"
                      value={values.waist}
                      onChange={(e) => handleFieldChange('waist', e.target.value)}
                      placeholder="32"
                      className="w-full px-2.5 py-1.5 bg-[#F7F4FF] border border-[#DDD0FF] rounded-xl text-sm font-bold text-[#29213D] focus:ring-2 focus:ring-[#7653C9]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 truncate mb-0.5">{t.hips}</label>
                    <input
                      type="number"
                      step="0.1"
                      value={values.hips}
                      onChange={(e) => handleFieldChange('hips', e.target.value)}
                      placeholder="38"
                      className="w-full px-2.5 py-1.5 bg-[#F7F4FF] border border-[#DDD0FF] rounded-xl text-sm font-bold text-[#29213D] focus:ring-2 focus:ring-[#7653C9]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 truncate mb-0.5">{t.outseam}</label>
                    <input
                      type="number"
                      step="0.1"
                      value={values.outseam}
                      onChange={(e) => handleFieldChange('outseam', e.target.value)}
                      placeholder="38"
                      className="w-full px-2.5 py-1.5 bg-[#F7F4FF] border border-[#DDD0FF] rounded-xl text-sm font-bold text-[#29213D] focus:ring-2 focus:ring-[#7653C9]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 truncate mb-0.5">{t.inseam}</label>
                    <input
                      type="number"
                      step="0.1"
                      value={values.inseam}
                      onChange={(e) => handleFieldChange('inseam', e.target.value)}
                      placeholder="28"
                      className="w-full px-2.5 py-1.5 bg-[#F7F4FF] border border-[#DDD0FF] rounded-xl text-sm font-bold text-[#29213D] focus:ring-2 focus:ring-[#7653C9]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 truncate mb-0.5">{t.thigh}</label>
                    <input
                      type="number"
                      step="0.1"
                      value={values.thigh}
                      onChange={(e) => handleFieldChange('thigh', e.target.value)}
                      placeholder="22"
                      className="w-full px-2.5 py-1.5 bg-[#F7F4FF] border border-[#DDD0FF] rounded-xl text-sm font-bold text-[#29213D] focus:ring-2 focus:ring-[#7653C9]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 truncate mb-0.5">{t.bottomFlare}</label>
                    <input
                      type="number"
                      step="0.1"
                      value={values.bottom_flare}
                      onChange={(e) => handleFieldChange('bottom_flare', e.target.value)}
                      placeholder="14"
                      className="w-full px-2.5 py-1.5 bg-[#F7F4FF] border border-[#DDD0FF] rounded-xl text-sm font-bold text-[#29213D] focus:ring-2 focus:ring-[#7653C9]"
                    />
                  </div>
                </>
              )}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#29213D] mb-1">
              {t.specialInstructions}
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Princess cut, boat neck, deep back with dori tassels"
              className="w-full px-3 py-2 bg-[#F7F4FF] border border-[#DDD0FF] rounded-xl text-sm font-semibold text-[#29213D] focus:ring-2 focus:ring-[#7653C9]"
            />
          </div>

          <div className="pt-2 flex items-center justify-end space-x-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm font-bold text-slate-600 hover:bg-slate-100 transition-colors"
            >
              {t.cancel}
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2.5 rounded-xl bg-[#7653C9] hover:bg-[#603FA8] text-white text-xs sm:text-sm font-bold shadow-royal transition-all active:scale-95 flex items-center space-x-1.5"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? t.loading : t.saveMeasurement}</span>
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
