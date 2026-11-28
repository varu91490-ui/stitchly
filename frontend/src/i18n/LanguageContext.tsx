import React, { createContext, useContext, useState } from 'react';
import { Language, translations, Translations } from './translations';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    // 1. Check explicit language choice
    const saved = localStorage.getItem('stitchly_language') as Language;
    if (saved && (saved === 'kn' || saved === 'en' || saved === 'hi')) {
      return saved;
    }
    // 2. Check user preferred language
    const storedUser = localStorage.getItem('stitchly_user');
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser);
        if (parsed.preferred_language && ['kn', 'en', 'hi'].includes(parsed.preferred_language)) {
          return parsed.preferred_language as Language;
        }
      } catch {
        // ignore JSON parse error
      }
    }
    return 'kn'; // Default to Kannada as originally designed for the boutique
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('stitchly_language', lang);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: translations[language] }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useTranslation = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useTranslation must be used within a LanguageProvider');
  }
  return context;
};
