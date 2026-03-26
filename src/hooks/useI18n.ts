import { useState, useEffect } from 'react';
import { translations, translationsEn } from '../types';

export type Language = 'zh' | 'en';

export function useI18n() {
  const [language, setLanguage] = useState<Language>(() => {
    const stored = localStorage.getItem('language') as Language | null;
    return stored || 'zh';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  const t = language === 'zh' ? translations : translationsEn;

  const tValue = (key: string): string => {
    const keys = key.split('.');
    let value: any = t;
    for (const k of keys) {
      value = value?.[k];
    }
    return value || key;
  };

  return { language, setLanguage, t, tValue };
}
