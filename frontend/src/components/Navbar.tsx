import React, { useState, useRef, useEffect } from 'react';
import { NavLink, useNavigate, Link } from 'react-router-dom';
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
  PlusCircle,
  Palette,
  Layers,
  Calendar,
  Boxes,
  TrendingUp,
  ChevronDown,
  Menu,
  X,
  ExternalLink,
  Truck,
  Wallet,
  Store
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
  const [studioMenuOpen, setStudioMenuOpen] = useState(false);
  const [analyticsMenuOpen, setAnalyticsMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const currentUser = authService.getCurrentUser();

  const studioRef = useRef<HTMLDivElement>(null);
  const analyticsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (studioRef.current && !studioRef.current.contains(event.target as Node)) {
        setStudioMenuOpen(false);
      }
      if (analyticsRef.current && !analyticsRef.current.contains(event.target as Node)) {
        setAnalyticsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  const handleLangChange = (lang: Language) => {
    setLanguage(lang);
    setLangMenuOpen(false);
  };

  const closeAllMenus = () => {
    setStudioMenuOpen(false);
    setAnalyticsMenuOpen(false);
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Top Header */}
      <header className="sticky top-0 z-30 bg-[#29213D] text-white shadow-royal border-b border-[#DDD0FF]/20">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2 sm:py-3 flex items-center justify-between">
          
          {/* Logo & Boutique Title */}
          <div className="flex items-center space-x-2 sm:space-x-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden p-1.5 -ml-1 text-[#DDD0FF] hover:text-white rounded-xl hover:bg-white/10"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <Link to="/" className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-gradient-to-tr from-[#7653C9] to-[#A78BFA] flex items-center justify-center shadow-royal text-lg sm:text-xl flex-shrink-0 hover:scale-105 transition-transform">
              ✂️
            </Link>
            <div className="min-w-0">
              <div className="flex items-center space-x-1.5 flex-wrap">
                <Link to="/" className="text-base sm:text-lg font-black tracking-wide text-white truncate hover:text-[#DDD0FF] transition-colors">
                  {currentUser?.shop_name || t.appName}
                </Link>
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
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2 text-xs lg:text-sm font-semibold">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `px-2.5 py-1.5 rounded-xl transition-all ${
                  isActive ? 'bg-[#7653C9] text-white shadow-sm' : 'text-[#DDD0FF] hover:text-white hover:bg-white/10'
                }`
              }
            >
              {t.navDashboard}
            </NavLink>

            <NavLink
              to="/orders"
              className={({ isActive }) =>
                `px-2.5 py-1.5 rounded-xl transition-all ${
                  isActive ? 'bg-[#7653C9] text-white shadow-sm' : 'text-[#DDD0FF] hover:text-white hover:bg-white/10'
                }`
              }
            >
              {t.navOrders}
            </NavLink>

            <NavLink
              to="/orders/new"
              className={({ isActive }) =>
                `px-2.5 py-1.5 rounded-xl transition-all flex items-center space-x-1 ${
                  isActive ? 'bg-[#7653C9] text-white shadow-sm' : 'text-[#DDD0FF] hover:text-white hover:bg-white/10'
                }`
              }
            >
              <PlusCircle className="w-3.5 h-3.5 text-yellow-300" />
              <span>{t.navNewOrder}</span>
            </NavLink>

            <NavLink
              to="/customers"
              className={({ isActive }) =>
                `px-2.5 py-1.5 rounded-xl transition-all ${
                  isActive ? 'bg-[#7653C9] text-white shadow-sm' : 'text-[#DDD0FF] hover:text-white hover:bg-white/10'
                }`
              }
            >
              {t.navCustomers}
            </NavLink>

            {/* Studio Menu Dropdown */}
            <div className="relative" ref={studioRef}>
              <button
                type="button"
                onClick={() => {
                  setStudioMenuOpen(!studioMenuOpen);
                  setAnalyticsMenuOpen(false);
                }}
                className={`px-2.5 py-1.5 rounded-xl transition-all flex items-center space-x-1 ${
                  studioMenuOpen ? 'bg-[#7653C9] text-white' : 'text-[#DDD0FF] hover:text-white hover:bg-white/10'
                }`}
              >
                <Palette className="w-3.5 h-3.5 text-[#A78BFA]" />
                <span>{language === 'kn' ? 'ಸ್ಟುಡಿಯೋ' : language === 'hi' ? 'स्टूडियो' : 'Studio'}</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {studioMenuOpen && (
                <div className="absolute left-0 mt-2 w-52 rounded-2xl bg-[#29213D] border border-[#DDD0FF]/30 shadow-royal-lg py-2 z-50 animate-in fade-in zoom-in-95">
                  <NavLink
                    to="/gallery"
                    onClick={closeAllMenus}
                    className="flex items-center space-x-2.5 px-3.5 py-2 text-xs font-semibold text-[#DDD0FF] hover:text-white hover:bg-[#7653C9]/40 transition-colors"
                  >
                    <Palette className="w-4 h-4 text-[#A78BFA]" />
                    <span>{t.navGallery}</span>
                  </NavLink>
                  <NavLink
                    to="/fabrics"
                    onClick={closeAllMenus}
                    className="flex items-center space-x-2.5 px-3.5 py-2 text-xs font-semibold text-[#DDD0FF] hover:text-white hover:bg-[#7653C9]/40 transition-colors"
                  >
                    <Layers className="w-4 h-4 text-[#A78BFA]" />
                    <span>{t.navFabrics}</span>
                  </NavLink>
                  <NavLink
                    to="/appointments"
                    onClick={closeAllMenus}
                    className="flex items-center space-x-2.5 px-3.5 py-2 text-xs font-semibold text-[#DDD0FF] hover:text-white hover:bg-[#7653C9]/40 transition-colors"
                  >
                    <Calendar className="w-4 h-4 text-[#A78BFA]" />
                    <span>{t.navAppointments}</span>
                  </NavLink>
                  <NavLink
                    to="/inventory"
                    onClick={closeAllMenus}
                    className="flex items-center space-x-2.5 px-3.5 py-2 text-xs font-semibold text-[#DDD0FF] hover:text-white hover:bg-[#7653C9]/40 transition-colors"
                  >
                    <Boxes className="w-4 h-4 text-[#A78BFA]" />
                    <span>{t.navInventory}</span>
                  </NavLink>
                  <div className="my-1 border-t border-[#DDD0FF]/15" />
                  <NavLink
                    to="/deliveries"
                    onClick={closeAllMenus}
                    className="flex items-center space-x-2.5 px-3.5 py-2 text-xs font-semibold text-[#DDD0FF] hover:text-white hover:bg-[#7653C9]/40 transition-colors"
                  >
                    <Truck className="w-4 h-4 text-emerald-400" />
                    <span>{t.navDeliveries}</span>
                  </NavLink>
                </div>
              )}
            </div>

            {/* Analytics & Finances Dropdown */}
            <div className="relative" ref={analyticsRef}>
              <button
                type="button"
                onClick={() => {
                  setAnalyticsMenuOpen(!analyticsMenuOpen);
                  setStudioMenuOpen(false);
                }}
                className={`px-2.5 py-1.5 rounded-xl transition-all flex items-center space-x-1 ${
                  analyticsMenuOpen ? 'bg-[#7653C9] text-white' : 'text-[#DDD0FF] hover:text-white hover:bg-white/10'
                }`}
              >
                <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                <span>{language === 'kn' ? 'ವಿಶ್ಲೇಷಣೆ' : language === 'hi' ? 'एनालिटिक्स' : 'Analytics'}</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {analyticsMenuOpen && (
                <div className="absolute left-0 mt-2 w-52 rounded-2xl bg-[#29213D] border border-[#DDD0FF]/30 shadow-royal-lg py-2 z-50 animate-in fade-in zoom-in-95">
                  <NavLink
                    to="/insights"
                    onClick={closeAllMenus}
                    className="flex items-center space-x-2.5 px-3.5 py-2 text-xs font-semibold text-[#DDD0FF] hover:text-white hover:bg-[#7653C9]/40 transition-colors"
                  >
                    <Sparkles className="w-4 h-4 text-yellow-300" />
                    <span>{t.navInsights}</span>
                  </NavLink>
                  <NavLink
                    to="/reports"
                    onClick={closeAllMenus}
                    className="flex items-center space-x-2.5 px-3.5 py-2 text-xs font-semibold text-[#DDD0FF] hover:text-white hover:bg-[#7653C9]/40 transition-colors"
                  >
                    <BarChart3 className="w-4 h-4 text-[#A78BFA]" />
                    <span>{t.navReports}</span>
                  </NavLink>
                  <NavLink
                    to="/expenses"
                    onClick={closeAllMenus}
                    className="flex items-center space-x-2.5 px-3.5 py-2 text-xs font-semibold text-[#DDD0FF] hover:text-white hover:bg-[#7653C9]/40 transition-colors"
                  >
                    <Wallet className="w-4 h-4 text-rose-300" />
                    <span>{t.navExpenses}</span>
                  </NavLink>
                </div>
              )}
            </div>

            {/* Public Customer Showcase Link */}
            <Link
              to="/catalog"
              target="_blank"
              rel="noopener noreferrer"
              className="px-2.5 py-1.5 rounded-xl bg-gradient-to-r from-[#A78BFA]/20 to-[#7653C9]/30 border border-[#A78BFA]/40 text-[#DDD0FF] hover:text-white hover:border-[#DDD0FF] transition-all flex items-center space-x-1"
              title="Open public digital showcase for customer browsing"
            >
              <Store className="w-3.5 h-3.5 text-yellow-300" />
              <span className="text-xs font-bold">{t.navPublicCatalog}</span>
              <ExternalLink className="w-3 h-3 text-[#DDD0FF]/60" />
            </Link>
          </nav>

          {/* Right Header Actions */}
          <div className="flex items-center space-x-1.5 sm:space-x-2.5 flex-shrink-0">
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
              <RefreshCw className="w-4 h-4" />
            </button>

            {/* Logout */}
            <button
              onClick={handleLogout}
              title={t.navLogout}
              className="p-1.5 sm:p-2 rounded-xl bg-white/10 hover:bg-red-500/30 text-[#DDD0FF] hover:text-red-300 transition-all"
            >
              <LogOut className="w-4 h-4" />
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

      {/* Mobile Slide-Over Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-4/5 max-w-xs bg-[#29213D] text-white shadow-2xl flex flex-col justify-between p-5 z-10 overflow-y-auto">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#DDD0FF]/20">
                <div className="flex items-center space-x-2">
                  <span className="text-xl">✂️</span>
                  <span className="font-black text-base tracking-wide">{currentUser?.shop_name || t.appName}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1 rounded-lg hover:bg-white/10 text-[#DDD0FF]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-1 text-sm font-semibold">
                <NavLink
                  to="/"
                  end
                  onClick={closeAllMenus}
                  className={({ isActive }) =>
                    `flex items-center space-x-3 px-3 py-2.5 rounded-xl transition-colors ${
                      isActive ? 'bg-[#7653C9] text-white' : 'text-[#DDD0FF] hover:bg-white/10'
                    }`
                  }
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span>{t.navDashboard}</span>
                </NavLink>

                <NavLink
                  to="/orders"
                  onClick={closeAllMenus}
                  className={({ isActive }) =>
                    `flex items-center space-x-3 px-3 py-2.5 rounded-xl transition-colors ${
                      isActive ? 'bg-[#7653C9] text-white' : 'text-[#DDD0FF] hover:bg-white/10'
                    }`
                  }
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{t.navOrders}</span>
                </NavLink>

                <NavLink
                  to="/orders/new"
                  onClick={closeAllMenus}
                  className={({ isActive }) =>
                    `flex items-center space-x-3 px-3 py-2.5 rounded-xl transition-colors ${
                      isActive ? 'bg-[#7653C9] text-white' : 'text-[#DDD0FF] hover:bg-white/10'
                    }`
                  }
                >
                  <PlusCircle className="w-4 h-4 text-yellow-300" />
                  <span>{t.navNewOrder}</span>
                </NavLink>

                <NavLink
                  to="/customers"
                  onClick={closeAllMenus}
                  className={({ isActive }) =>
                    `flex items-center space-x-3 px-3 py-2.5 rounded-xl transition-colors ${
                      isActive ? 'bg-[#7653C9] text-white' : 'text-[#DDD0FF] hover:bg-white/10'
                    }`
                  }
                >
                  <Users className="w-4 h-4" />
                  <span>{t.navCustomers}</span>
                </NavLink>

                <div className="pt-2 pb-1 text-[10px] uppercase tracking-wider text-[#A78BFA] font-black">
                  {language === 'kn' ? 'ಸ್ಟುಡಿಯೋ ಮತ್ತು ವಿನ್ಯಾಸ' : 'Studio & Atelier'}
                </div>

                <NavLink
                  to="/gallery"
                  onClick={closeAllMenus}
                  className={({ isActive }) =>
                    `flex items-center space-x-3 px-3 py-2 rounded-xl transition-colors ${
                      isActive ? 'bg-[#7653C9] text-white' : 'text-[#DDD0FF] hover:bg-white/10'
                    }`
                  }
                >
                  <Palette className="w-4 h-4 text-[#A78BFA]" />
                  <span>{t.navGallery}</span>
                </NavLink>

                <NavLink
                  to="/fabrics"
                  onClick={closeAllMenus}
                  className={({ isActive }) =>
                    `flex items-center space-x-3 px-3 py-2 rounded-xl transition-colors ${
                      isActive ? 'bg-[#7653C9] text-white' : 'text-[#DDD0FF] hover:bg-white/10'
                    }`
                  }
                >
                  <Layers className="w-4 h-4 text-[#A78BFA]" />
                  <span>{t.navFabrics}</span>
                </NavLink>

                <NavLink
                  to="/appointments"
                  onClick={closeAllMenus}
                  className={({ isActive }) =>
                    `flex items-center space-x-3 px-3 py-2 rounded-xl transition-colors ${
                      isActive ? 'bg-[#7653C9] text-white' : 'text-[#DDD0FF] hover:bg-white/10'
                    }`
                  }
                >
                  <Calendar className="w-4 h-4 text-[#A78BFA]" />
                  <span>{t.navAppointments}</span>
                </NavLink>

                <NavLink
                  to="/inventory"
                  onClick={closeAllMenus}
                  className={({ isActive }) =>
                    `flex items-center space-x-3 px-3 py-2 rounded-xl transition-colors ${
                      isActive ? 'bg-[#7653C9] text-white' : 'text-[#DDD0FF] hover:bg-white/10'
                    }`
                  }
                >
                  <Boxes className="w-4 h-4 text-[#A78BFA]" />
                  <span>{t.navInventory}</span>
                </NavLink>

                <NavLink
                  to="/deliveries"
                  onClick={closeAllMenus}
                  className={({ isActive }) =>
                    `flex items-center space-x-3 px-3 py-2 rounded-xl transition-colors ${
                      isActive ? 'bg-[#7653C9] text-white' : 'text-[#DDD0FF] hover:bg-white/10'
                    }`
                  }
                >
                  <Truck className="w-4 h-4 text-emerald-400" />
                  <span>{t.navDeliveries}</span>
                </NavLink>

                <div className="pt-2 pb-1 text-[10px] uppercase tracking-wider text-[#A78BFA] font-black">
                  {language === 'kn' ? 'ಖಾತೆ ಮತ್ತು ಒಳನೋಟಗಳು' : 'Finances & Insights'}
                </div>

                <NavLink
                  to="/insights"
                  onClick={closeAllMenus}
                  className={({ isActive }) =>
                    `flex items-center space-x-3 px-3 py-2 rounded-xl transition-colors ${
                      isActive ? 'bg-[#7653C9] text-white' : 'text-[#DDD0FF] hover:bg-white/10'
                    }`
                  }
                >
                  <Sparkles className="w-4 h-4 text-yellow-300" />
                  <span>{t.navInsights}</span>
                </NavLink>

                <NavLink
                  to="/reports"
                  onClick={closeAllMenus}
                  className={({ isActive }) =>
                    `flex items-center space-x-3 px-3 py-2 rounded-xl transition-colors ${
                      isActive ? 'bg-[#7653C9] text-white' : 'text-[#DDD0FF] hover:bg-white/10'
                    }`
                  }
                >
                  <BarChart3 className="w-4 h-4 text-[#A78BFA]" />
                  <span>{t.navReports}</span>
                </NavLink>

                <NavLink
                  to="/expenses"
                  onClick={closeAllMenus}
                  className={({ isActive }) =>
                    `flex items-center space-x-3 px-3 py-2 rounded-xl transition-colors ${
                      isActive ? 'bg-[#7653C9] text-white' : 'text-[#DDD0FF] hover:bg-white/10'
                    }`
                  }
                >
                  <Wallet className="w-4 h-4 text-rose-300" />
                  <span>{t.navExpenses}</span>
                </NavLink>

                <div className="pt-2">
                  <Link
                    to="/catalog"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeAllMenus}
                    className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-[#7653C9]/40 border border-[#A78BFA]/50 text-white font-bold"
                  >
                    <div className="flex items-center space-x-2.5">
                      <Store className="w-4 h-4 text-yellow-300" />
                      <span>{t.navPublicCatalog}</span>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-[#DDD0FF]" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#DDD0FF]/20">
              <button
                type="button"
                onClick={handleLogout}
                className="w-full flex items-center justify-center space-x-2 py-2.5 rounded-xl bg-red-500/20 text-red-200 font-bold text-xs hover:bg-red-500/30 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>{t.navLogout}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Center Voice Button (Bottom Center) */}
      <div className="fixed bottom-16 sm:bottom-20 left-1/2 -translate-x-1/2 z-40">
        <button
          type="button"
          onClick={onOpenVoice}
          className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-tr from-[#7653C9] via-[#8E6DE3] to-[#A78BFA] text-white rounded-full flex flex-col items-center justify-center shadow-royal-lg ring-4 ring-white active:scale-95 hover:scale-105 transition-all animate-mic"
          aria-label={t.navVoiceAssistant}
        >
          <Mic className="w-6 h-6 sm:w-7 sm:h-7 text-white drop-shadow-md" />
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

          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="flex flex-col items-center justify-center flex-1 py-1 text-[11px] font-bold transition-all text-slate-400 hover:text-[#29213D]"
          >
            <div className="p-1 rounded-xl transition-colors">
              <Menu className="w-5 h-5" />
            </div>
            <span className="mt-0.5 truncate">{language === 'kn' ? 'ಇನ್ನಷ್ಟು' : language === 'hi' ? 'अन्य' : 'More'}</span>
          </button>

        </div>
      </nav>
    </>
  );
};
