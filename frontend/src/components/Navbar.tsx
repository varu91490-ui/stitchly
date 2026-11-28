import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  ShoppingBag,
  BarChart3,
  Mic,
  RefreshCw,
  Sparkles,
  Globe,
  LogOut,
  PlusCircle
} from 'lucide-react';
import { useTranslation } from '../i18n/LanguageContext';
import { Language } from '../i18n/translations';
import { authService } from '../services/auth';

interface NavbarProps {
  onOpenVoice: () => void;
  isOffline: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenVoice, isOffline }) => {
  const { t, language, setLanguage } = useTranslation();
  const navigate = useNavigate();
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const currentUser = authService.getCurrentUser();

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  const handleLangChange = (lang: Language) => {
    setLanguage(lang);
    setLangMenuOpen(false);
  };

  return (
    <>
      {/* Top Header */}
      <header className="sticky top-0 z-30 bg-[#29213D] text-white shadow-royal border-b border-[#DDD0FF]/20">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 sm:py-3.5 flex items-center justify-between">
          
          {/* Logo & Boutique Title */}
          <div className="flex items-center space-x-2.5 sm:space-x-3 min-w-0">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-tr from-[#7653C9] to-[#A78BFA] flex items-center justify-center shadow-royal text-lg sm:text-xl flex-shrink-0">
              ✂️
            </div>
            <div className="min-w-0">
              <div className="flex items-center space-x-1.5 flex-wrap">
                <span className="text-base sm:text-xl font-black tracking-wide text-white truncate">
                  {currentUser?.shop_name || t.appName}
                </span>
                {currentUser?.is_demo && (
                  <span className="bg-[#A78BFA]/20 border border-[#A78BFA] text-[#DDD0FF] text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-full uppercase tracking-wider flex-shrink-0">
                    Judge Demo
                  </span>
                )}
              </div>
              <p className="text-[10px] sm:text-xs text-[#DDD0FF]/80 truncate font-medium">
                {t.appTagline}
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-3 text-sm font-semibold">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `px-3 py-1.5 rounded-xl transition-all ${
                  isActive ? 'bg-[#7653C9] text-white shadow-sm' : 'text-[#DDD0FF] hover:text-white hover:bg-white/10'
                }`
              }
            >
              {t.navDashboard}
            </NavLink>
            <NavLink
              to="/orders"
              className={({ isActive }) =>
                `px-3 py-1.5 rounded-xl transition-all ${
                  isActive ? 'bg-[#7653C9] text-white shadow-sm' : 'text-[#DDD0FF] hover:text-white hover:bg-white/10'
                }`
              }
            >
              {t.navOrders}
            </NavLink>
            <NavLink
              to="/orders/new"
              className={({ isActive }) =>
                `px-3 py-1.5 rounded-xl transition-all flex items-center space-x-1 ${
                  isActive ? 'bg-[#7653C9] text-white shadow-sm' : 'text-[#DDD0FF] hover:text-white hover:bg-white/10'
                }`
              }
            >
              <PlusCircle className="w-4 h-4" />
              <span>{t.navNewOrder}</span>
            </NavLink>
            <NavLink
              to="/customers"
              className={({ isActive }) =>
                `px-3 py-1.5 rounded-xl transition-all ${
                  isActive ? 'bg-[#7653C9] text-white shadow-sm' : 'text-[#DDD0FF] hover:text-white hover:bg-white/10'
                }`
              }
            >
              {t.navCustomers}
            </NavLink>
            <NavLink
              to="/deliveries"
              className={({ isActive }) =>
                `px-3 py-1.5 rounded-xl transition-all ${
                  isActive ? 'bg-[#7653C9] text-white shadow-sm' : 'text-[#DDD0FF] hover:text-white hover:bg-white/10'
                }`
              }
            >
              {t.navDeliveries}
            </NavLink>
            <NavLink
              to="/expenses"
              className={({ isActive }) =>
                `px-3 py-1.5 rounded-xl transition-all ${
                  isActive ? 'bg-[#7653C9] text-white shadow-sm' : 'text-[#DDD0FF] hover:text-white hover:bg-white/10'
                }`
              }
            >
              {t.navExpenses}
            </NavLink>
            <NavLink
              to="/reports"
              className={({ isActive }) =>
                `px-3 py-1.5 rounded-xl transition-all ${
                  isActive ? 'bg-[#7653C9] text-white shadow-sm' : 'text-[#DDD0FF] hover:text-white hover:bg-white/10'
                }`
              }
            >
              {t.navReports}
            </NavLink>
          </nav>

          {/* Right Header Actions */}
          <div className="flex items-center space-x-1.5 sm:space-x-3 flex-shrink-0">
            {isOffline && (
              <span className="bg-amber-400 text-amber-950 text-[10px] sm:text-xs px-2 py-0.5 rounded-full font-bold shadow animate-pulse">
                Offline
              </span>
            )}

            {/* Language Selector Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className="flex items-center space-x-1 px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-white transition-all border border-[#DDD0FF]/30 active:scale-95"
                title="ಬಾಷೆ ಬದಲಿಸಿ / Switch Language"
              >
                <Globe className="w-3.5 h-3.5 text-[#A78BFA]" />
                <span>
                  {language === 'kn' ? 'ಕನ್ನಡ' : language === 'hi' ? 'हिन्दी' : 'English'}
                </span>
              </button>

              {langMenuOpen && (
                <div className="absolute right-0 mt-2 w-36 rounded-xl bg-[#29213D] border border-[#DDD0FF]/30 shadow-royal-lg py-1.5 z-50 animate-in fade-in zoom-in-95">
                  <button
                    type="button"
                    onClick={() => handleLangChange('kn')}
                    className={`w-full text-left px-3 py-2 text-xs font-semibold flex items-center justify-between hover:bg-[#7653C9]/40 ${
                      language === 'kn' ? 'text-[#A78BFA] font-bold' : 'text-slate-200'
                    }`}
                  >
                    <span>ಕನ್ನಡ (Kannada)</span>
                    {language === 'kn' && '✓'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLangChange('en')}
                    className={`w-full text-left px-3 py-2 text-xs font-semibold flex items-center justify-between hover:bg-[#7653C9]/40 ${
                      language === 'en' ? 'text-[#A78BFA] font-bold' : 'text-slate-200'
                    }`}
                  >
                    <span>English</span>
                    {language === 'en' && '✓'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLangChange('hi')}
                    className={`w-full text-left px-3 py-2 text-xs font-semibold flex items-center justify-between hover:bg-[#7653C9]/40 ${
                      language === 'hi' ? 'text-[#A78BFA] font-bold' : 'text-slate-200'
                    }`}
                  >
                    <span>हिन्दी (Hindi)</span>
                    {language === 'hi' && '✓'}
                  </button>
                </div>
              )}
            </div>

            {/* Refresh */}
            <button
              onClick={() => window.location.reload()}
              title="Refresh"
              className="p-1.5 sm:p-2 rounded-xl bg-white/10 hover:bg-white/20 text-[#DDD0FF] hover:text-white transition-all"
            >
              <RefreshCw className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            {/* Logout */}
            <button
              onClick={handleLogout}
              title={t.navLogout}
              className="p-1.5 sm:p-2 rounded-xl bg-white/10 hover:bg-red-500/30 text-[#DDD0FF] hover:text-red-300 transition-all"
            >
              <LogOut className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>

        {/* Demo Mode Notice Banner */}
        {currentUser?.is_demo && (
          <div className="bg-[#7653C9] text-white text-[11px] sm:text-xs font-medium py-1 px-4 text-center border-t border-[#DDD0FF]/20 flex items-center justify-center space-x-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>{t.demoNotice}</span>
          </div>
        )}
      </header>

      {/* Floating Center Voice Button (Bottom Center) */}
      <div className="fixed bottom-16 sm:bottom-20 left-1/2 -translate-x-1/2 z-40">
        <button
          type="button"
          onClick={onOpenVoice}
          className="w-15 h-15 sm:w-16 sm:h-16 bg-gradient-to-tr from-[#7653C9] via-[#8E6DE3] to-[#A78BFA] text-white rounded-full flex flex-col items-center justify-center shadow-royal-lg ring-4 ring-white active:scale-95 hover:scale-105 transition-all animate-mic"
          aria-label={t.navVoiceAssistant}
        >
          <Mic className="w-7 h-7 sm:w-8 sm:h-8 text-white drop-shadow-md" />
          <span className="text-[9px] font-black tracking-wider uppercase text-yellow-200">
            {language === 'kn' ? 'ಧ್ವನಿ' : language === 'hi' ? 'आवाज़' : 'Voice'}
          </span>
        </button>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#DDD0FF] shadow-[0_-8px_30px_rgba(41,33,61,0.08)]">
        <div className="max-w-md mx-auto flex justify-around items-center h-16 px-1">
          
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `flex flex-col items-center justify-center flex-1 py-1 text-[11px] font-bold transition-all ${
                isActive ? 'text-[#7653C9]' : 'text-slate-400 hover:text-[#29213D]'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <div className={`p-1 rounded-xl transition-colors ${isActive ? 'bg-[#DDD0FF]/60 text-[#7653C9]' : ''}`}>
                  <LayoutDashboard className="w-5 h-5" />
                </div>
                <span className="mt-0.5 truncate">{t.navDashboard}</span>
              </>
            )}
          </NavLink>

          <NavLink
            to="/customers"
            className={({ isActive }) =>
              `flex flex-col items-center justify-center flex-1 py-1 text-[11px] font-bold transition-all ${
                isActive ? 'text-[#7653C9]' : 'text-slate-400 hover:text-[#29213D]'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <div className={`p-1 rounded-xl transition-colors ${isActive ? 'bg-[#DDD0FF]/60 text-[#7653C9]' : ''}`}>
                  <Users className="w-5 h-5" />
                </div>
                <span className="mt-0.5 truncate">{t.navCustomers}</span>
              </>
            )}
          </NavLink>

          {/* Spacer for Floating Voice Mic */}
          <div className="w-14 pointer-events-none" />

          <NavLink
            to="/orders"
            className={({ isActive }) =>
              `flex flex-col items-center justify-center flex-1 py-1 text-[11px] font-bold transition-all ${
                isActive ? 'text-[#7653C9]' : 'text-slate-400 hover:text-[#29213D]'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <div className={`p-1 rounded-xl transition-colors ${isActive ? 'bg-[#DDD0FF]/60 text-[#7653C9]' : ''}`}>
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <span className="mt-0.5 truncate">{t.navOrders}</span>
              </>
            )}
          </NavLink>

          <NavLink
            to="/reports"
            className={({ isActive }) =>
              `flex flex-col items-center justify-center flex-1 py-1 text-[11px] font-bold transition-all ${
                isActive ? 'text-[#7653C9]' : 'text-slate-400 hover:text-[#29213D]'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <div className={`p-1 rounded-xl transition-colors ${isActive ? 'bg-[#DDD0FF]/60 text-[#7653C9]' : ''}`}>
                  <BarChart3 className="w-5 h-5" />
                </div>
                <span className="mt-0.5 truncate">{t.navReports}</span>
              </>
            )}
          </NavLink>

        </div>
      </nav>
    </>
  );
};
