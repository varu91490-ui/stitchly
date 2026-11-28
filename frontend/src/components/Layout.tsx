import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { VoiceAssistantModal } from './VoiceAssistantModal';
import { Mic } from 'lucide-react';
import { useTranslation } from '../i18n/LanguageContext';

export const Layout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const [isVoiceOpen, setIsVoiceOpen] = useState<boolean>(false);
  const [isOffline, setIsOffline] = useState<boolean>(!navigator.onLine);
  const { language } = useTranslation();

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#F5F4F0] flex font-sans text-[#202B3C] selection:bg-[#E8D9B8] selection:text-[#17243A]">
      
      {/* Persistent Left Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main Content Workspace */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Header */}
        <Header
          onToggleSidebar={() => setSidebarOpen(true)}
          onOpenVoice={() => setIsVoiceOpen(true)}
          isOffline={isOffline}
        />

        {/* Dynamic Page Content */}
        <main className="flex-1 w-full max-w-7xl mx-auto px-3 sm:px-6 py-5 sm:py-6 pb-24 md:pb-12">
          <Outlet />
        </main>

        {/* Floating Voice Assistant Trigger (Mobile / Quick access) */}
        <div className="fixed bottom-6 right-6 z-40 md:hidden">
          <button
            type="button"
            onClick={() => setIsVoiceOpen(true)}
            className="w-14 h-14 bg-[#17243A] text-[#C6A66B] rounded-full flex flex-col items-center justify-center shadow-studio-lg border-2 border-[#C6A66B] active:scale-95 hover:scale-105 transition-all animate-mic"
            aria-label="Voice Assistant"
          >
            <Mic className="w-6 h-6 text-[#C6A66B]" />
            <span className="text-[9px] font-black uppercase tracking-wider text-[#E8D9B8]">
              {language === 'kn' ? 'ಧ್ವನಿ' : language === 'hi' ? 'आवाज़' : 'Voice'}
            </span>
          </button>
        </div>

      </div>

      {/* Multilingual Voice Assistant Modal */}
      <VoiceAssistantModal
        isOpen={isVoiceOpen}
        onClose={() => setIsVoiceOpen(false)}
        onSuccess={() => {
          window.dispatchEvent(new Event('order_updated'));
        }}
      />

    </div>
  );
};
