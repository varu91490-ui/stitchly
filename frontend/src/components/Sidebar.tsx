import React, { useState } from 'react';
import { NavLink, useNavigate, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  ShoppingBag,
  Truck,
  Palette,
  Layers,
  Ruler,
  Boxes,
  Receipt,
  TrendingUp,
  Store,
  Globe,
  LogOut,
  Sparkles,
  X,
  ExternalLink,
  PlusCircle,
  Scissors
} from 'lucide-react';
import { useTranslation } from '../i18n/LanguageContext';
import { Language } from '../i18n/translations';
import { authService } from '../services/auth';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { t, language, setLanguage } = useTranslation();
  const navigate = useNavigate();
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const currentUser = authService.getCurrentUser();

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  const navItemClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
      isActive
        ? 'bg-[#233653] text-[#E8D9B8] border-l-4 border-[#C6A66B] shadow-sm font-bold'
        : 'text-slate-300 hover:text-white hover:bg-[#233653]/40'
    }`;

  const navContent = (
    <div className="flex flex-col h-full bg-[#17243A] text-white">
      
      {/* Brand & Studio Title */}
      <div className="p-4 sm:p-5 border-b border-[#233653] flex items-center justify-between">
        <Link to="/" onClick={onClose} className="flex items-center space-x-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#233653] to-[#17243A] border border-[#C6A66B]/50 flex items-center justify-center shadow text-[#C6A66B] font-bold text-lg flex-shrink-0">
            <Scissors className="w-5 h-5 text-[#C6A66B]" />
          </div>
          <div className="min-w-0">
            <h1 className="font-extrabold text-sm sm:text-base tracking-tight text-white truncate">
              {currentUser?.shop_name || t.appName}
            </h1>
            <p className="text-[10px] text-[#C6A66B] font-medium tracking-wide truncate">
              Boutique & Tailoring Studio
            </p>
          </div>
        </Link>
        <button
          type="button"
          onClick={onClose}
          className="md:hidden p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-[#233653]"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Demo Account Indicator */}
      {currentUser?.is_demo && (
        <div className="mx-4 mt-3 px-3 py-1.5 bg-[#233653] border border-[#C6A66B]/30 rounded-xl flex items-center space-x-2">
          <Sparkles className="w-3.5 h-3.5 text-[#C6A66B] flex-shrink-0" />
          <span className="text-[10px] font-bold text-[#E8D9B8] uppercase tracking-wider">
            {t.demoBadge}
          </span>
        </div>
      )}

      {/* Navigation Groups */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6 scrollbar-thin">
        
        {/* GROUP 1: BUSINESS */}
        <div className="space-y-1">
          <div className="px-3 pb-1 text-[10px] font-black uppercase tracking-wider text-[#C6A66B]/90">
            {t.navGroupBusiness}
          </div>
          <NavLink to="/" end onClick={onClose} className={navItemClass}>
            <LayoutDashboard className="w-4 h-4 text-[#C6A66B]" />
            <span>{t.navDashboard}</span>
          </NavLink>
          <NavLink to="/customers" onClick={onClose} className={navItemClass}>
            <Users className="w-4 h-4 text-slate-400" />
            <span>{t.navCustomers}</span>
          </NavLink>
          <NavLink to="/orders" onClick={onClose} className={navItemClass}>
            <ShoppingBag className="w-4 h-4 text-slate-400" />
            <span>{t.navOrders}</span>
          </NavLink>
          <NavLink to="/deliveries" onClick={onClose} className={navItemClass}>
            <Truck className="w-4 h-4 text-slate-400" />
            <span>{t.navDeliveries}</span>
          </NavLink>
        </div>

        {/* GROUP 2: STUDIO */}
        <div className="space-y-1">
          <div className="px-3 pb-1 text-[10px] font-black uppercase tracking-wider text-[#C6A66B]/90">
            {t.navGroupStudio}
          </div>
          <NavLink to="/gallery" onClick={onClose} className={navItemClass}>
            <Palette className="w-4 h-4 text-[#C6A66B]" />
            <span>{t.navGallery}</span>
          </NavLink>
          <NavLink to="/fabrics" onClick={onClose} className={navItemClass}>
            <Layers className="w-4 h-4 text-slate-400" />
            <span>{t.navFabrics}</span>
          </NavLink>
          <NavLink to="/measurements" onClick={onClose} className={navItemClass}>
            <Ruler className="w-4 h-4 text-slate-400" />
            <span>{t.navMeasurements}</span>
          </NavLink>
        </div>

        {/* GROUP 3: MANAGEMENT */}
        <div className="space-y-1">
          <div className="px-3 pb-1 text-[10px] font-black uppercase tracking-wider text-[#C6A66B]/90">
            {t.navGroupManagement}
          </div>
          <NavLink to="/inventory" onClick={onClose} className={navItemClass}>
            <Boxes className="w-4 h-4 text-slate-400" />
            <span>{t.navInventory}</span>
          </NavLink>
          <NavLink to="/expenses" onClick={onClose} className={navItemClass}>
            <Receipt className="w-4 h-4 text-slate-400" />
            <span>{t.navExpenses}</span>
          </NavLink>
          <NavLink to="/insights" onClick={onClose} className={navItemClass}>
            <TrendingUp className="w-4 h-4 text-[#C6A66B]" />
            <span>{t.navInsights}</span>
          </NavLink>
        </div>

        {/* PUBLIC CLIENT SHOWCASE */}
        <div className="pt-1">
          <Link
            to="/catalog"
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#233653]/60 border border-[#C6A66B]/30 hover:border-[#C6A66B] text-slate-200 hover:text-white transition-all text-xs font-bold"
          >
            <div className="flex items-center space-x-2.5">
              <Store className="w-4 h-4 text-[#C6A66B]" />
              <span>{t.navPublicCatalog}</span>
            </div>
            <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
          </Link>
        </div>

      </div>

      {/* User & Settings Footer */}
      <div className="p-4 border-t border-[#233653] space-y-3 bg-[#131d2e]">
        
        {/* Language Selector Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setLangMenuOpen(!langMenuOpen)}
            className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-[#233653] hover:bg-[#2c4366] text-xs font-semibold text-slate-200 border border-slate-700 transition-colors"
          >
            <div className="flex items-center space-x-2">
              <Globe className="w-4 h-4 text-[#C6A66B]" />
              <span>
                {language === 'kn' ? 'ಕನ್ನಡ (KN)' : language === 'hi' ? 'हिन्दी (HI)' : 'English (EN)'}
              </span>
            </div>
            <span className="text-[10px] text-slate-400">▼</span>
          </button>

          {langMenuOpen && (
            <div className="absolute bottom-12 left-0 right-0 rounded-xl bg-[#17243A] border border-[#233653] shadow-xl py-1 z-50">
              <button
                type="button"
                onClick={() => {
                  setLanguage('kn');
                  setLangMenuOpen(false);
                }}
                className={`w-full text-left px-3 py-2 text-xs font-medium flex items-center justify-between hover:bg-[#233653] ${
                  language === 'kn' ? 'text-[#C6A66B] font-bold' : 'text-slate-200'
                }`}
              >
                <span>ಕನ್ನಡ (Kannada)</span>
                {language === 'kn' && '✓'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setLanguage('en');
                  setLangMenuOpen(false);
                }}
                className={`w-full text-left px-3 py-2 text-xs font-medium flex items-center justify-between hover:bg-[#233653] ${
                  language === 'en' ? 'text-[#C6A66B] font-bold' : 'text-slate-200'
                }`}
              >
                <span>English</span>
                {language === 'en' && '✓'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setLanguage('hi');
                  setLangMenuOpen(false);
                }}
                className={`w-full text-left px-3 py-2 text-xs font-medium flex items-center justify-between hover:bg-[#233653] ${
                  language === 'hi' ? 'text-[#C6A66B] font-bold' : 'text-slate-200'
                }`}
              >
                <span>हिन्दी (Hindi)</span>
                {language === 'hi' && '✓'}
              </button>
            </div>
          )}
        </div>

        {/* User Card & Logout */}
        <div className="flex items-center justify-between pt-1">
          <div className="min-w-0 pr-2">
            <p className="text-xs font-bold text-white truncate">
              {currentUser?.name || 'Tailor Master'}
            </p>
            <p className="text-[10px] text-slate-400 truncate">
              @{currentUser?.username || 'user'}
            </p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            title={t.navLogout}
            className="p-2 rounded-xl bg-[#233653] hover:bg-rose-950 text-slate-300 hover:text-rose-300 transition-colors"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>

      </div>

    </div>
  );

  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <aside className="hidden md:flex flex-col w-64 h-screen sticky top-0 border-r border-[#233653] z-30 flex-shrink-0">
        {navContent}
      </aside>

      {/* Mobile Slide-out Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <div className="relative w-72 max-w-[80vw] h-full shadow-2xl z-10 flex flex-col">
            {navContent}
          </div>
        </div>
      )}
    </>
  );
};
