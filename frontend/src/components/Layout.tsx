import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { VoiceAssistantModal } from './VoiceAssistantModal';

export const Layout: React.FC = () => {
  const [isVoiceOpen, setIsVoiceOpen] = useState<boolean>(false);
  const [isOffline, setIsOffline] = useState<boolean>(!navigator.onLine);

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
    <div className="min-h-screen bg-[#F7F4FF] flex flex-col font-sans text-[#29213D] selection:bg-[#DDD0FF] selection:text-[#29213D]">
      <Navbar
        onOpenVoice={() => setIsVoiceOpen(true)}
        isOffline={isOffline}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-3 sm:px-6 py-4 pb-28 md:pb-12">
        <Outlet />
      </main>

      {/* Global Voice Assistant Modal */}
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
