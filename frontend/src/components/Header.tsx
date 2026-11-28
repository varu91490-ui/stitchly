import React from 'react';
import { Link } from 'react-router-dom';
import {
  Menu,
  PlusCircle,
  Mic,
  Sparkles,
  WifiOff,
  Scissors
} from 'lucide-react';
import { useTranslation } from '../i18n/LanguageContext';
import { authService } from '../services/auth';

interface HeaderProps {
  onToggleSidebar: () => void;
  onOpenVoice: () => void;
  isOffline: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  onToggleSidebar,
  onOpenVoice,
  isOffline,
}) => {
  const { t, language } = useTranslation();
  const currentUser = authService.getCurrentUser();

  return (
    <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-[#E5E7EB] shadow-xs">
      
      {/* Demo Sandbox Alert Ribbon if active */}
      {currentUser?.is_demo && (
        <div className="bg-[#17243A] text-[#E8D9B8] px-4 py-1 text-[11px] sm:text-xs font-semibold flex items-center justify-center space-x-2 border-b border-[#C6A66B]/30">
          <Sparkles className="w-3.5 h-3.5 text-[#C6A66B]" />
          <span>{t.demoNotice}</span>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between">
        
        {/* Left: Mobile Menu Toggle & Title */}
        <div className="flex items-center space-x-3">
          <button
            type="button"
            onClick={onToggleSidebar}
            className="md:hidden p-2 rounded-xl text-[#202B3C] hover:bg-slate-100 border border-[#E5E7EB]"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="hidden sm:block">
            <h2 className="text-base font-extrabold text-[#17243A] tracking-tight">
              {currentUser?.shop_name || t.appName}
            </h2>
            <p className="text-[11px] text-[#788394] font-medium">
              {t.appTagline}
            </p>
          </div>

          <div className="sm:hidden flex items-center space-x-2">
            <span className="w-7 h-7 rounded-lg bg-[#17243A] text-[#C6A66B] flex items-center justify-center text-xs font-bold">
              ✂️
            </span>
            <span className="font-extrabold text-xs text-[#17243A] truncate max-w-[150px]">
              {currentUser?.shop_name || 'Stitchly'}
            </span>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {isOffline && (
            <span className="bg-amber-100 text-amber-900 border border-amber-300 text-[10px] sm:text-xs px-2.5 py-1 rounded-full font-bold flex items-center space-x-1">
              <WifiOff className="w-3 h-3 text-amber-700" />
              <span>Offline</span>
            </span>
          )}

          {/* Quick Voice Assistant Mic Trigger */}
          <button
            type="button"
            onClick={onOpenVoice}
            className="flex items-center space-x-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl bg-[#F5F4F0] hover:bg-[#E8D9B8]/40 border border-[#C6A66B]/50 text-[#17243A] text-xs font-bold transition-all shadow-xs active:scale-95"
            title="ಧ್ವನಿ ಸಹಾಯಕ / Voice Assistant"
          >
            <Mic className="w-4 h-4 text-[#C6A66B]" />
            <span className="hidden sm:inline font-extrabold text-[#17243A]">
              {language === 'kn' ? 'ಧ್ವನಿ ನಮೂದು' : language === 'hi' ? 'आवाज़' : 'Voice Assistant'}
            </span>
          </button>

          {/* Primary Action: New Order */}
          <Link
            to="/orders/new"
            className="flex items-center space-x-1.5 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-[#17243A] hover:bg-[#233653] text-[#E8D9B8] hover:text-white text-xs font-extrabold transition-all shadow-sm border border-[#C6A66B]/30 active:scale-95"
          >
            <PlusCircle className="w-4 h-4 text-[#C6A66B]" />
            <span>{t.navNewOrder}</span>
          </Link>
        </div>

      </div>
    </header>
  );
};
