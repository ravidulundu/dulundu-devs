import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';

import enCommon from './locales/en/common.json';
import ptBrCommon from './locales/pt-br/common.json';
import trCommon from './locales/tr/common.json';

export const supportedLanguages = ['en', 'tr', 'pt-br'] as const;
export type SupportedLanguage = (typeof supportedLanguages)[number];

export const languageNames: Record<SupportedLanguage, string> = {
  en: 'English',
  tr: 'Türkçe',
  'pt-br': 'Português',
};

const resources = {
  en: { common: enCommon },
  tr: { common: trCommon },
  'pt-br': { common: ptBrCommon },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    defaultNS: 'common',
    ns: ['common'],
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['path', 'localStorage', 'navigator'],
      lookupFromPathIndex: 0,
      caches: ['localStorage'],
    },
  });

export default i18n;
