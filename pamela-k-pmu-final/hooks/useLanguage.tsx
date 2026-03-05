'use client';

import React, { createContext, useContext, useState, useCallback, useSyncExternalStore } from 'react';
import { translations, Language, TranslationType } from '@/lib/translations';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationType;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const LANGUAGE_KEY = 'pamelak-language';

// Custom store for language preference
const createLanguageStore = () => {
  let listeners: Array<() => void> = [];
  
  return {
    subscribe: (listener: () => void) => {
      listeners.push(listener);
      return () => {
        listeners = listeners.filter(l => l !== listener);
      };
    },
    getSnapshot: (): Language => {
      if (typeof window === 'undefined') return 'en';
      
      const saved = localStorage.getItem(LANGUAGE_KEY) as Language | null;
      if (saved && ['en', 'es', 'fr'].includes(saved)) {
        return saved;
      }
      
      const browserLang = navigator.language.split('-')[0];
      if (['en', 'es', 'fr'].includes(browserLang)) {
        return browserLang as Language;
      }
      
      return 'en';
    },
    setValue: (value: Language) => {
      if (typeof window !== 'undefined') {
        localStorage.setItem(LANGUAGE_KEY, value);
        listeners.forEach(listener => listener());
      }
    }
  };
};

const languageStore = createLanguageStore();

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const language = useSyncExternalStore(
    languageStore.subscribe,
    languageStore.getSnapshot,
    () => 'en' // Server snapshot
  );

  const setLanguage = useCallback((lang: Language) => {
    languageStore.setValue(lang);
  }, []);

  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

export const languageNames: Record<Language, string> = {
  en: 'English',
  es: 'Español',
  fr: 'Français',
};

export const languageFlags: Record<Language, string> = {
  en: '🇬🇧',
  es: '🇪🇸',
  fr: '🇫🇷',
};
