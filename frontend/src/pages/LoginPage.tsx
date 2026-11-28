import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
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
  ShieldCheck,
  CheckCircle2,
  Check
} from 'lucide-react';

export const LoginPage: React.FC = () => {
  const { t, language, setLanguage } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();

  // If path is /login, default to sign in; otherwise default to sign up (sign-up first)
  const isSignInPath = location.pathname === '/login';
  const [activeTab, setActiveTab] = useState<'signup' | 'signin'>(isSignInPath ? 'signin' : 'signup');

  // Form State
  const [shopName, setShopName] = useState<string>('');
  const [name, setName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [username, setUsername] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState<boolean>(false);

  // Status & Feedback
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [demoLoading, setDemoLoading] = useState<boolean>(false);

  useEffect(() => {
    // If user is already authenticated, redirect to dashboard
    if (authService.getCurrentUser()) {
      navigate('/', { replace: true });
    }
  }, [navigate]);

  useEffect(() => {
    setActiveTab(location.pathname === '/login' ? 'signin' : 'signup');
    setError(null);
    setSuccess(null);
  }, [location.pathname]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    // Validation
    if (activeTab === 'signup') {
      if (!shopName.trim()) {
        setError(language === 'kn' ? 'ದಯವಿಟ್ಟು ಬೊಟಿಕ್ / ಅಂಗಡಿಯ ಹೆಸರನ್ನು ನಮೂದಿಸಿ' : 'Please enter your boutique or shop name');
        return;
      }
      if (!name.trim()) {
        setError(language === 'kn' ? 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ' : 'Please enter your full name');
        return;
      }
      if (!username.trim() || username.trim().length < 3) {
        setError(language === 'kn' ? 'ಬಳಕೆದಾರರ ಹೆಸರು ಕನಿಷ್ಠ 3 ಅಕ್ಷರಗಳಾಗಿರಬೇಕು' : 'Username must be at least 3 characters');
        return;
      }
      if (password.length < 4) {
        setError(language === 'kn' ? 'ಪಾಸ್‌ವರ್ಡ್ ಕನಿಷ್ಠ 4 ಅಕ್ಷರಗಳಾಗಿರಬೇಕು' : 'Password must be at least 4 characters');
        return;
      }
      if (password !== confirmPassword) {
        setError(t.passwordMismatch);
        return;
      }
    } else {
      if (!username.trim()) {
        setError(language === 'kn' ? 'ಬಳಕೆದಾರರ ಹೆಸರನ್ನು ನಮೂದಿಸಿ' : 'Please enter your username');
        return;
      }
      if (!password) {
        setError(language === 'kn' ? 'ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ' : 'Please enter your password');
        return;
      }
    }

    setLoading(true);
    try {
      if (activeTab === 'signup') {
        await authService.register(name.trim(), username.trim(), password, shopName.trim(), phone.trim() || undefined, language);
        setSuccess(language === 'kn' ? 'ಖಾತೆ ಯಶಸ್ವಿಯಾಗಿ ರಚನೆಯಾಗಿದೆ! ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಕರೆದೊಯ್ಯಲಾಗುತ್ತಿದೆ...' : 'Boutique registered successfully! Redirecting...');
        setTimeout(() => navigate('/'), 600);
      } else {
        await authService.login(username.trim(), password);
        navigate('/');
      }
    } catch (err: any) {
      setError(err.message || (language === 'kn' ? 'ಪ್ರಕ್ರಿಯೆ ವಿಫಲವಾಗಿದೆ. ದಯವಿಟ್ಟು ಪರಿಶೀಲಿಸಿ.' : 'Authentication failed. Please verify credentials.'));
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setError(null);
    setSuccess(null);
    setDemoLoading(true);
    try {
      await authService.demoLogin();
      navigate('/');
    } catch (err: any) {
      setError(err.message || (language === 'kn' ? 'ಡೆಮೋ ಲಾಗಿನ್ ವಿಫಲವಾಗಿದೆ. ದಯವಿಟ್ಟು ಸರ್ವರ್ ಸಂಪರ್ಕ ಪರಿಶೀಲಿಸಿ.' : 'Judge demo login failed. Please verify server connection.'));
    } finally {
      setDemoLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F4F0] flex flex-col justify-center items-center p-3 sm:p-6 relative">
      
      {/* Top Bar with Language Selector */}
      <header className="absolute top-4 left-4 right-4 max-w-5xl mx-auto flex items-center justify-between z-20">
        <div className="flex items-center space-x-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#17243A] text-[#C6A66B] flex items-center justify-center font-bold text-lg shadow-sm border border-[#C6A66B]/30">
            ✂️
          </div>
          <div>
            <span className="font-extrabold text-sm sm:text-base text-[#17243A] tracking-tight">Stitchly</span>
            <span className="text-[10px] sm:text-xs text-[#788394] ml-2 hidden sm:inline">Boutique & Tailoring Studio</span>
          </div>
        </div>

        {/* Language Switcher */}
        <div className="flex items-center bg-white border border-[#E5E7EB] rounded-xl p-1 shadow-sm">
          <Globe className="w-3.5 h-3.5 text-[#C6A66B] ml-1.5 mr-1" />
          {(['kn', 'en', 'hi'] as Language[]).map((lang) => (
            <button
              key={lang}
              type="button"
              onClick={() => setLanguage(lang)}
              className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all ${
                language === lang
                  ? 'bg-[#17243A] text-[#C6A66B] shadow-sm'
                  : 'text-[#202B3C] hover:text-[#17243A] hover:bg-slate-100'
              }`}
            >
              {lang === 'kn' ? 'ಕನ್ನಡ' : lang === 'hi' ? 'हिन्दी' : 'EN'}
            </button>
          ))}
        </div>
      </header>

      {/* Main Container */}
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-studio-lg p-6 sm:p-8 border border-[#E5E7EB] z-10 my-16">
        
        {/* Studio Badge */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#17243A] text-[#C6A66B] mb-3 shadow-md border border-[#C6A66B]/30 text-2xl">
            ✂️
          </div>
          <h1 className="text-2xl font-black text-[#17243A] tracking-tight">
            {activeTab === 'signup' ? t.signUpTitle : t.signInTitle}
          </h1>
          <p className="text-xs text-[#788394] mt-1 font-medium">
            {t.authSubtitle}
          </p>
        </div>

        {/* Tab Switcher: Sign Up vs Sign In */}
        <div className="flex p-1 bg-[#F5F4F0] rounded-xl mb-6 border border-[#E5E7EB]">
          <button
            type="button"
            onClick={() => {
              setActiveTab('signup');
              navigate('/signup', { replace: true });
            }}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'signup'
                ? 'bg-white text-[#17243A] shadow-sm border border-[#E5E7EB]'
                : 'text-[#788394] hover:text-[#17243A]'
            }`}
          >
            {t.registerButton}
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('signin');
              navigate('/login', { replace: true });
            }}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'signin'
                ? 'bg-white text-[#17243A] shadow-sm border border-[#E5E7EB]'
                : 'text-[#788394] hover:text-[#17243A]'
            }`}
          >
            {t.loginButton}
          </button>
        </div>

        {/* Judge Demo Quick Access Card */}
        <div className="mb-6 p-4 rounded-xl bg-gradient-to-r from-[#17243A] to-[#233653] text-white border border-[#C6A66B]/40 shadow-sm relative overflow-hidden">
          <div className="flex items-start justify-between">
            <div className="space-y-1 pr-3">
              <div className="flex items-center space-x-1.5">
                <Sparkles className="w-4 h-4 text-[#C6A66B]" />
                <span className="text-xs font-black tracking-wide text-[#E8D9B8] uppercase">
                  {t.demoButtonTitle}
                </span>
              </div>
              <p className="text-[11px] text-slate-300 leading-snug">
                {t.demoButtonSubtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={handleDemoLogin}
              disabled={demoLoading || loading}
              className="px-3.5 py-2 bg-[#C6A66B] hover:bg-[#b08e50] text-[#17243A] text-xs font-black rounded-lg shadow transition-all flex items-center space-x-1 flex-shrink-0 active:scale-95 disabled:opacity-60"
            >
              {demoLoading ? (
                <span>{language === 'kn' ? 'ತೆರೆಯುತ್ತಿದೆ...' : 'Loading...'}</span>
              ) : (
                <>
                  <span>{language === 'kn' ? 'ಪ್ರವೇಶ' : 'Access'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Alerts */}
        {error && (
          <div className="mb-5 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium flex items-center space-x-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-500" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="mb-5 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 flex-shrink-0 text-emerald-600" />
            <span>{success}</span>
          </div>
        )}

        {/* Authentication Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {activeTab === 'signup' && (
            <>
              {/* Boutique / Shop Name */}
              <div>
                <label className="block text-xs font-bold text-[#202B3C] mb-1.5">
                  {t.shopName} <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Store className="w-4 h-4 text-[#788394] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={shopName}
                    onChange={(e) => setShopName(e.target.value)}
                    required
                    placeholder="e.g. Royal Silk Boutique & Tailors"
                    className="w-full pl-10 pr-3 py-2.5 bg-[#F5F4F0] border border-[#E5E7EB] rounded-xl text-xs font-medium text-[#202B3C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C6A66B] focus:border-transparent transition-all"
                  />
                </div>
              </div>

              {/* Owner Full Name */}
              <div>
                <label className="block text-xs font-bold text-[#202B3C] mb-1.5">
                  {language === 'kn' ? 'ಮಾಲೀಕರ ಪೂರ್ಣ ಹೆಸರು' : 'Tailor / Owner Full Name'} <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#788394] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    placeholder="e.g. Geetha Bai"
                    className="w-full pl-10 pr-3 py-2.5 bg-[#F5F4F0] border border-[#E5E7EB] rounded-xl text-xs font-medium text-[#202B3C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C6A66B] focus:border-transparent transition-all"
                  />
                </div>
              </div>

              {/* Phone Number */}
              <div>
                <label className="block text-xs font-bold text-[#202B3C] mb-1.5">
                  {t.phone} <span className="text-[10px] text-[#788394]">({language === 'kn' ? 'ಐಚ್ಛಿಕ' : 'Optional'})</span>
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-[#788394] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 9876543210"
                    className="w-full pl-10 pr-3 py-2.5 bg-[#F5F4F0] border border-[#E5E7EB] rounded-xl text-xs font-medium text-[#202B3C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C6A66B] focus:border-transparent transition-all"
                  />
                </div>
              </div>
            </>
          )}

          {/* Username */}
          <div>
            <label className="block text-xs font-bold text-[#202B3C] mb-1.5">
              {t.username} <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-[#788394] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                placeholder="e.g. geethaboutique"
                className="w-full pl-10 pr-3 py-2.5 bg-[#F5F4F0] border border-[#E5E7EB] rounded-xl text-xs font-medium text-[#202B3C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C6A66B] focus:border-transparent transition-all"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-xs font-bold text-[#202B3C] mb-1.5">
              {t.password} <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#788394] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                className="w-full pl-10 pr-10 py-2.5 bg-[#F5F4F0] border border-[#E5E7EB] rounded-xl text-xs font-medium text-[#202B3C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C6A66B] focus:border-transparent transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#788394] hover:text-[#202B3C]"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Confirm Password (Sign-Up only) */}
          {activeTab === 'signup' && (
            <div>
              <label className="block text-xs font-bold text-[#202B3C] mb-1.5">
                {t.confirmPassword} <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#788394] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-2.5 bg-[#F5F4F0] border border-[#E5E7EB] rounded-xl text-xs font-medium text-[#202B3C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C6A66B] focus:border-transparent transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#788394] hover:text-[#202B3C]"
                >
                  {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading || demoLoading}
            className="w-full py-3 bg-[#17243A] hover:bg-[#233653] text-[#E8D9B8] hover:text-white rounded-xl text-xs sm:text-sm font-extrabold shadow-sm transition-all flex items-center justify-center space-x-2 border border-[#C6A66B]/30 disabled:opacity-50 mt-2"
          >
            {loading ? (
              <span>{language === 'kn' ? 'ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...' : 'Processing...'}</span>
            ) : (
              <>
                <span>{activeTab === 'signup' ? t.registerButton : t.loginButton}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Footer Switcher */}
        <div className="mt-6 text-center text-xs text-[#788394] font-medium pt-4 border-t border-[#E5E7EB]">
          {activeTab === 'signup' ? (
            <p>
              {t.alreadyRegistered}{' '}
              <button
                type="button"
                onClick={() => {
                  setActiveTab('signin');
                  navigate('/login');
                }}
                className="font-bold text-[#17243A] hover:text-[#C6A66B] underline ml-1"
              >
                {t.loginButton}
              </button>
            </p>
          ) : (
            <p>
              {t.createNewAccount}{' '}
              <button
                type="button"
                onClick={() => {
                  setActiveTab('signup');
                  navigate('/signup');
                }}
                className="font-bold text-[#17243A] hover:text-[#C6A66B] underline ml-1"
              >
                {t.registerButton}
              </button>
            </p>
          )}
        </div>

        {/* Data Security Note */}
        <div className="mt-4 flex items-center justify-center space-x-1.5 text-[11px] text-[#788394]">
          <ShieldCheck className="w-3.5 h-3.5 text-[#C6A66B]" />
          <span>{language === 'kn' ? 'ನಿಮ್ಮ ಬೊಟಿಕ್ ಡೇಟಾ ಪ್ರತ್ಯೇಕವಾಗಿ ಸುರಕ್ಷಿತವಾಗಿರುತ್ತದೆ' : 'Multi-tenant isolated & encrypted boutique data'}</span>
        </div>

      </div>
    </div>
  );
};
