import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/auth';
import { useTranslation } from '../i18n/LanguageContext';
import { Language } from '../i18n/translations';
import {
  Lock,
  User,
  Sparkles,
  AlertCircle,
  Eye,
  EyeOff,
  Store,
  Phone,
  Globe,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

export const LoginPage: React.FC = () => {
  const { t, language, setLanguage } = useTranslation();
  const navigate = useNavigate();

  const [isRegister, setIsRegister] = useState<boolean>(false);
  const [name, setName] = useState<string>('');
  const [shopName, setShopName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [username, setUsername] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [demoLoading, setDemoLoading] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (isRegister) {
        await authService.register(name, username, password, shopName, phone, language);
      } else {
        await authService.login(username, password);
      }
      navigate('/');
    } catch (err: any) {
      setError(err.message || 'ಲಾಗಿನ್ ವಿಫಲವಾಗಿದೆ. ದಯವಿಟ್ಟು ಪರಿಶೀಲಿಸಿ.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setError(null);
    setDemoLoading(true);
    try {
      await authService.demoLogin();
      navigate('/');
    } catch (err: any) {
      setError(err.message || 'ಡೆಮೋ ಲಾಗಿನ್ ವಿಫಲವಾಗಿದೆ. ದಯವಿಟ್ಟು ಸರ್ವರ್ ಸಂಪರ್ಕ ಪರಿಶೀಲಿಸಿ.');
    } finally {
      setDemoLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F4FF] flex flex-col justify-center items-center p-3 sm:p-6 relative overflow-hidden">
      {/* Decorative ambient background glows */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#DDD0FF] rounded-full blur-3xl opacity-60 pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-[#A78BFA] rounded-full blur-3xl opacity-40 pointer-events-none" />

      {/* Language Switcher in corner */}
      <div className="absolute top-4 right-4 z-20 flex items-center bg-white/80 backdrop-blur-md border border-[#DDD0FF] rounded-2xl p-1 shadow-sm">
        {(['kn', 'en', 'hi'] as Language[]).map((lang) => (
          <button
            key={lang}
            type="button"
            onClick={() => setLanguage(lang)}
            className={`px-2.5 py-1 text-xs font-bold rounded-xl transition-all ${
              language === lang
                ? 'bg-[#7653C9] text-white shadow-sm'
                : 'text-[#29213D] hover:text-[#7653C9] hover:bg-[#DDD0FF]/40'
            }`}
          >
            {lang === 'kn' ? 'ಕನ್ನಡ' : lang === 'hi' ? 'हिन्दी' : 'EN'}
          </button>
        ))}
      </div>

      <div className="w-full max-w-md bg-white/90 backdrop-blur-xl rounded-3xl shadow-royal-lg p-6 sm:p-8 border border-[#DDD0FF] z-10">
        
        {/* Branding */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-18 h-18 sm:w-20 sm:h-20 bg-gradient-to-tr from-[#7653C9] to-[#A78BFA] rounded-3xl mb-3 shadow-royal text-3xl sm:text-4xl text-white transform hover:rotate-6 transition-transform">
            ✂️
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#29213D] tracking-tight">
            {t.appName}
          </h1>
          <p className="text-xs sm:text-sm font-semibold text-[#7653C9] mt-1">
            {t.authSubtitle}
          </p>
        </div>

        {/* JUDGE DEMO LOGIN BUTTON (COMPETITION HIGHLIGHT) */}
        <div className="mb-6">
          <button
            type="button"
            onClick={handleDemoLogin}
            disabled={demoLoading || loading}
            className="w-full bg-gradient-to-r from-[#7653C9] via-[#8E6DE3] to-[#7653C9] hover:from-[#603FA8] hover:to-[#7653C9] text-white p-3.5 rounded-2xl shadow-royal transition-all transform active:scale-98 flex items-center justify-between text-left group border border-[#DDD0FF]/40"
          >
            <div className="flex items-center space-x-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0 group-hover:bg-white/30 transition-colors">
                <Sparkles className="w-5 h-5 text-amber-300" />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-extrabold flex items-center space-x-1.5 truncate">
                  <span>{t.demoButtonTitle}</span>
                  <span className="bg-amber-400 text-[#29213D] text-[10px] font-black px-1.5 py-0.2 rounded-full uppercase">
                    1-Click
                  </span>
                </div>
                <p className="text-[11px] text-[#DDD0FF] font-medium truncate">
                  {t.demoButtonSubtitle}
                </p>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-amber-300 flex-shrink-0 transform group-hover:translate-x-1 transition-transform ml-2" />
          </button>
          <div className="flex items-center justify-center space-x-1 mt-1.5 text-[11px] text-slate-500 font-medium">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>{t.demoNotice}</span>
          </div>
        </div>

        <div className="relative flex py-2 items-center">
          <div className="flex-grow border-t border-[#DDD0FF]"></div>
          <span className="flex-shrink mx-4 text-xs font-bold text-slate-400 uppercase tracking-wider">
            {language === 'kn' ? 'ಅಥವಾ ಖಾತೆಗೆ ಲಾಗಿನ್ ಮಾಡಿ' : language === 'hi' ? 'या खाते में लॉगिन करें' : 'Or Regular Account'}
          </span>
          <div className="flex-grow border-t border-[#DDD0FF]"></div>
        </div>

        {/* Tab Toggle */}
        <div className="flex bg-[#F7F4FF] rounded-2xl p-1 mb-5 border border-[#DDD0FF]">
          <button
            type="button"
            onClick={() => { setIsRegister(false); setError(null); }}
            className={`flex-1 py-2 text-center font-bold text-xs sm:text-sm rounded-xl transition-all ${
              !isRegister ? 'bg-white text-[#7653C9] shadow-sm' : 'text-slate-500 hover:text-[#29213D]'
            }`}
          >
            {t.loginButton}
          </button>
          <button
            type="button"
            onClick={() => { setIsRegister(true); setError(null); }}
            className={`flex-1 py-2 text-center font-bold text-xs sm:text-sm rounded-xl transition-all ${
              isRegister ? 'bg-white text-[#7653C9] shadow-sm' : 'text-slate-500 hover:text-[#29213D]'
            }`}
          >
            {t.registerButton}
          </button>
        </div>

        {error && (
          <div className="flex items-start space-x-2 p-3 mb-4 bg-red-50 text-red-800 rounded-xl text-xs sm:text-sm border border-red-200">
            <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span className="font-semibold break-words-safe">{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {isRegister && (
            <>
              <div>
                <label className="block text-xs font-bold text-[#29213D] mb-1">
                  {language === 'kn' ? 'ನಿಮ್ಮ ಹೆಸರು' : language === 'hi' ? 'आपका नाम' : 'Full Name'}
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Lakshmi Devi"
                    className="w-full pl-9 pr-3 py-2.5 bg-[#F7F4FF] border border-[#DDD0FF] rounded-xl text-sm font-semibold text-[#29213D] focus:outline-none focus:ring-2 focus:ring-[#7653C9]"
                  />
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#29213D] mb-1">
                  {t.shopName}
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={shopName}
                    onChange={(e) => setShopName(e.target.value)}
                    placeholder="Sri Chamundeshwari Designer Studio"
                    className="w-full pl-9 pr-3 py-2.5 bg-[#F7F4FF] border border-[#DDD0FF] rounded-xl text-sm font-semibold text-[#29213D] focus:outline-none focus:ring-2 focus:ring-[#7653C9]"
                  />
                  <Store className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#29213D] mb-1">
                  {t.phone}
                </label>
                <div className="relative">
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="9876543210"
                    className="w-full pl-9 pr-3 py-2.5 bg-[#F7F4FF] border border-[#DDD0FF] rounded-xl text-sm font-semibold text-[#29213D] focus:outline-none focus:ring-2 focus:ring-[#7653C9]"
                  />
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                </div>
              </div>
            </>
          )}

          <div>
            <label className="block text-xs font-bold text-[#29213D] mb-1">
              {t.username}
            </label>
            <div className="relative">
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="studio_owner"
                className="w-full pl-9 pr-3 py-2.5 bg-[#F7F4FF] border border-[#DDD0FF] rounded-xl text-sm font-semibold text-[#29213D] focus:outline-none focus:ring-2 focus:ring-[#7653C9]"
              />
              <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#29213D] mb-1">
              {t.password}
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-9 pr-10 py-2.5 bg-[#F7F4FF] border border-[#DDD0FF] rounded-xl text-sm font-semibold text-[#29213D] focus:outline-none focus:ring-2 focus:ring-[#7653C9]"
              />
              <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#7653C9] hover:bg-[#603FA8] text-white font-bold py-3 rounded-2xl shadow-royal transition-all active:scale-98 flex items-center justify-center space-x-2 text-sm mt-2"
          >
            <span>{loading ? t.loading : isRegister ? t.registerButton : t.loginButton}</span>
          </button>
        </form>

      </div>
    </div>
  );
};
