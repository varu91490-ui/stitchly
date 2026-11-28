import React, { useState, useEffect } from 'react';
import {
  Mic,
  MicOff,
  Check,
  X,
  AlertCircle,
  RefreshCw,
  HelpCircle,
  Volume2,
  Plus,
  Trash2,
  Sparkles,
  Scissors,
  CheckCircle2
} from 'lucide-react';
import { useKannadaVoice } from '../hooks/useKannadaVoice';
import { voiceService } from '../services/voice';
import { VoiceParseResponse, ExtractedGarment, MatchedCustomer } from '../types';
import { useTranslation } from '../i18n/LanguageContext';

interface VoiceAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const VoiceAssistantModal: React.FC<VoiceAssistantModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const { t, language } = useTranslation();

  const {
    isListening,
    transcript,
    setTranscript,
    error: voiceError,
    isSupported,
    startListening,
    stopListening,
    speakText,
  } = useKannadaVoice(language);

  const [mode, setMode] = useState<'RECORD' | 'QUERY'>('RECORD');
  const [draftId, setDraftId] = useState<number | null>(null);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Extracted draft fields (editable)
  const [customerName, setCustomerName] = useState<string>('');
  const [customerId, setCustomerId] = useState<number | null>(null);
  const [matchedCustomers, setMatchedCustomers] = useState<MatchedCustomer[]>([]);
  const [isAmbiguous, setIsAmbiguous] = useState<boolean>(false);
  const [garments, setGarments] = useState<ExtractedGarment[]>([]);
  const [totalAmount, setTotalAmount] = useState<string>('');
  const [advanceAmount, setAdvanceAmount] = useState<string>('');
  const [deliveryDate, setDeliveryDate] = useState<string>('');
  const [kannadaSummary, setKannadaSummary] = useState<string>('');

  // Query mode state
  const [queryResponse, setQueryResponse] = useState<string | null>(null);

  // Automatically start listening when modal opens
  useEffect(() => {
    if (isOpen) {
      setDraftId(null);
      resetForm();
      if (isSupported) {
        startListening();
      }
    } else {
      stopListening();
    }
  }, [isOpen]);

  // When speech stops and we have a transcript, process it automatically
  useEffect(() => {
    if (!isListening && transcript.trim().length > 0) {
      handleProcessSpeech(transcript);
    }
  }, [isListening]);

  const resetForm = () => {
    setCustomerName('');
    setCustomerId(null);
    setMatchedCustomers([]);
    setIsAmbiguous(false);
    setGarments([]);
    setTotalAmount('');
    setAdvanceAmount('');
    setDeliveryDate('');
    setKannadaSummary('');
    setQueryResponse(null);
    setErrorMessage(null);
  };

  const handleProcessSpeech = async (text: string) => {
    if (!text.trim()) return;
    setIsProcessing(true);
    setErrorMessage(null);

    try {
      if (mode === 'QUERY') {
        const res = await voiceService.query(text);
        setQueryResponse(res.kannada_response);
        speakText(res.kannada_response);
      } else {
        const res: VoiceParseResponse = await voiceService.parse(text, draftId);
        setDraftId(res.draft_id || null);
        setKannadaSummary(res.kannada_summary);

        if (res.customer_name) setCustomerName(res.customer_name);
        if (res.customer_id) setCustomerId(res.customer_id);
        if (res.is_ambiguous_customer) {
          setIsAmbiguous(true);
          setMatchedCustomers(res.matched_customers);
        } else {
          setIsAmbiguous(false);
        }

        if (res.garments && res.garments.length > 0) {
          setGarments(res.garments);
        }
        if (res.total_amount) setTotalAmount(res.total_amount.toString());
        if (res.advance_amount) setAdvanceAmount(res.advance_amount.toString());
        const dDate = res.expected_delivery_date || res.delivery_date;
        if (dDate) {
          const d = new Date(dDate);
          setDeliveryDate(d.toISOString().split('T')[0]);
        }

        // Voice summary confirmation
        if (res.kannada_summary) {
          speakText(res.kannada_summary);
        }
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'ಧ್ವನಿ ಪ್ರಕ್ರಿಯೆಗೊಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSelectCustomer = (c: MatchedCustomer) => {
    setCustomerId(c.id);
    setCustomerName(c.name);
    setIsAmbiguous(false);
  };

  const handleConfirmOrder = async () => {
    if (!draftId) return;
    setIsProcessing(true);
    setErrorMessage(null);

    try {
      await voiceService.confirmDraft(draftId, {
        customer_name: customerName,
        customer_id: customerId || undefined,
        garments,
        total_amount: totalAmount ? parseFloat(totalAmount) : undefined,
        advance_amount: advanceAmount ? parseFloat(advanceAmount) : undefined,
        expected_delivery_date: deliveryDate ? new Date(deliveryDate).toISOString() : undefined,
      });

      onSuccess();
      onClose();
    } catch (err: any) {
      setErrorMessage(err.message || 'ಆರ್ಡರ್ ರಚಿಸಲು ವಿಫಲವಾಗಿದೆ');
    } finally {
      setIsProcessing(false);
    }
  };

  const sampleCommandsByLang: Record<string, string[]> = {
    kn: [
      'ಪ್ರಿಯಾಂಕಾ ಎರಡು ಬ್ಲೌಸ್ ಕೊಟ್ಟಿದ್ದಾರೆ',
      'ಒಟ್ಟು ಸಾವಿರ ರೂಪಾಯಿ, ಐನೂರು ಅಡ್ವಾನ್ಸ್',
      'ನಾಳೆ ಸಂಜೆ ಐದು ಗಂಟೆಗೆ ಕೊಡಬೇಕು',
      'ಇವತ್ತು ಎಷ್ಟು ಹಣ ಬಂತು?',
    ],
    en: [
      'Priyanka gave two bridal blouses',
      'Total 1200 rupees, 500 advance',
      'Deliver by 15th of this month',
      'How much money collected today?',
    ],
    hi: [
      'सुनीता ने दो ब्लाउज़ दिए हैं',
      'कुल एक हज़ार रुपये, पाँच सौ एडवांस',
      'पंद्रह तारीख को डिलीवरी देनी है',
      'आज कितना रुपया आया?',
    ],
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#29213D]/60 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-royal-lg border border-[#DDD0FF] max-h-[90vh] flex flex-col my-auto overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-[#DDD0FF]/60 bg-[#F7F4FF]">
          <div className="flex items-center space-x-2.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#7653C9] to-[#A78BFA] text-white flex items-center justify-center shadow-royal">
              <Sparkles className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-[#29213D]">
                {t.voiceModalTitle}
              </h2>
              <p className="text-xs text-[#7653C9] font-semibold">
                {language === 'kn' ? 'ಕನ್ನಡ' : language === 'hi' ? 'हिन्दी' : 'English'} • Speech AI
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

        {/* Mode Selector */}
        <div className="flex bg-[#F7F4FF] p-1 border-b border-[#DDD0FF]/40">
          <button
            type="button"
            onClick={() => { setMode('RECORD'); resetForm(); }}
            className={`flex-1 py-1.5 text-xs font-bold rounded-xl transition-all ${
              mode === 'RECORD' ? 'bg-[#7653C9] text-white shadow-sm' : 'text-slate-500 hover:text-[#29213D]'
            }`}
          >
            {language === 'kn' ? 'ಆರ್ಡರ್ ನಮೂದು (Record Order)' : language === 'hi' ? 'ऑर्डर दर्ज करें' : 'Record Order'}
          </button>
          <button
            type="button"
            onClick={() => { setMode('QUERY'); resetForm(); }}
            className={`flex-1 py-1.5 text-xs font-bold rounded-xl transition-all ${
              mode === 'QUERY' ? 'bg-[#7653C9] text-white shadow-sm' : 'text-slate-500 hover:text-[#29213D]'
            }`}
          >
            {language === 'kn' ? 'ಲೆಕ್ಕ ಕೇಳಿ (Query Insights)' : language === 'hi' ? 'लेखा-जोखा पूछें' : 'Voice Insights'}
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-4">
          
          {/* Mic Button & Status */}
          <div className="flex flex-col items-center justify-center py-4 bg-[#F7F4FF] rounded-3xl border border-[#DDD0FF]">
            <button
              type="button"
              onClick={isListening ? stopListening : startListening}
              className={`w-20 h-20 rounded-full flex items-center justify-center transition-all ${
                isListening
                  ? 'bg-rose-500 text-white animate-mic shadow-lg'
                  : 'bg-gradient-to-tr from-[#7653C9] to-[#A78BFA] text-white shadow-royal hover:scale-105'
              }`}
            >
              {isListening ? <MicOff className="w-8 h-8" /> : <Mic className="w-8 h-8" />}
            </button>
            <p className="mt-3 text-xs sm:text-sm font-bold text-[#29213D]">
              {isListening ? t.voiceStatusListening : t.voiceStatusIdle}
            </p>
            {isProcessing && (
              <span className="text-[11px] font-semibold text-[#7653C9] mt-1 animate-pulse">
                {t.voiceStatusProcessing}
              </span>
            )}
          </div>

          {/* Transcript display */}
          {transcript && (
            <div className="p-3.5 bg-white rounded-2xl border border-[#DDD0FF] space-y-1">
              <span className="text-[11px] font-bold text-slate-400 block">{t.voiceTranscriptLabel}</span>
              <p className="text-sm font-black text-[#29213D]">"{transcript}"</p>
            </div>
          )}

          {/* Query Response */}
          {queryResponse && (
            <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 space-y-1">
              <span className="text-xs font-bold text-emerald-800 block">ಉತ್ತರ (AI Response):</span>
              <p className="text-sm font-black text-emerald-950">{queryResponse}</p>
            </div>
          )}

          {/* Structured Order Draft Card */}
          {draftId && mode === 'RECORD' && (
            <div className="p-4 bg-[#F7F4FF] rounded-3xl border border-[#DDD0FF] space-y-3">
              <div className="flex justify-between items-center border-b border-[#DDD0FF]/60 pb-2">
                <span className="text-xs font-black text-[#7653C9] uppercase">
                  {t.voiceParsedCardTitle}
                </span>
                <span className="text-[10px] font-bold bg-white text-emerald-700 px-2 py-0.5 rounded-full border border-emerald-200">
                  AI Draft #{draftId}
                </span>
              </div>

              {kannadaSummary && (
                <p className="text-xs font-bold text-[#29213D] bg-white p-2.5 rounded-xl border border-[#DDD0FF]/60">
                  🗣️ {kannadaSummary}
                </p>
              )}

              {/* Ambiguous customer matches */}
              {isAmbiguous && matchedCustomers.length > 0 && (
                <div className="p-2.5 bg-amber-50 rounded-xl border border-amber-200 space-y-1.5">
                  <span className="text-xs font-bold text-amber-900 block">
                    ಹೊಂದಾಣಿಕೆಯಾದ ಗ್ರಾಹಕರನ್ನು ಆಯ್ಕೆಮಾಡಿ:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {matchedCustomers.map((mc) => (
                      <button
                        key={mc.id}
                        type="button"
                        onClick={() => handleSelectCustomer(mc)}
                        className="px-2.5 py-1 text-xs font-bold bg-white border border-amber-300 rounded-lg text-amber-900 hover:bg-amber-100"
                      >
                        {mc.name} ({mc.phone || 'ನಂಬರ್ ಇಲ್ಲ'})
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Editable Fields */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-0.5">{t.customerName}</label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-white border border-[#DDD0FF] rounded-xl font-bold text-[#29213D]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-0.5">{t.deliveryDate}</label>
                  <input
                    type="date"
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-white border border-[#DDD0FF] rounded-xl font-bold text-[#29213D]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-0.5">{t.totalAmount} (₹)</label>
                  <input
                    type="number"
                    value={totalAmount}
                    onChange={(e) => setTotalAmount(e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-white border border-[#DDD0FF] rounded-xl font-bold text-[#29213D]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-0.5">{t.advancePaid} (₹)</label>
                  <input
                    type="number"
                    value={advanceAmount}
                    onChange={(e) => setAdvanceAmount(e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-white border border-[#DDD0FF] rounded-xl font-bold text-[#29213D]"
                  />
                </div>
              </div>

              {/* Garment list */}
              {garments.length > 0 && (
                <div className="space-y-1 pt-1">
                  <span className="text-[11px] font-bold text-slate-500 block">{t.garments}:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {garments.map((g, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-xl bg-white border border-[#DDD0FF] text-xs font-bold text-[#29213D]"
                      >
                        {g.garment_name} x {g.quantity}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={handleConfirmOrder}
                disabled={isProcessing}
                className="w-full py-2.5 bg-[#7653C9] hover:bg-[#603FA8] text-white rounded-xl text-xs sm:text-sm font-black shadow-royal flex items-center justify-center space-x-1.5 transition-all"
              >
                <Check className="w-4 h-4 text-amber-300" />
                <span>{isProcessing ? t.loading : t.voiceSaveOrderBtn}</span>
              </button>
            </div>
          )}

          {/* Sample Commands */}
          <div className="pt-2">
            <span className="text-xs font-bold text-slate-500 block mb-2">
              💡 {t.voiceTryCommandsTitle}
            </span>
            <div className="space-y-1.5">
              {(sampleCommandsByLang[language] || sampleCommandsByLang.kn).map((cmd, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setTranscript(cmd);
                    handleProcessSpeech(cmd);
                  }}
                  className="w-full text-left px-3 py-2 rounded-xl bg-[#F7F4FF] hover:bg-[#DDD0FF]/40 border border-[#DDD0FF]/60 text-xs font-semibold text-[#29213D] transition-colors"
                >
                  "{cmd}"
                </button>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
