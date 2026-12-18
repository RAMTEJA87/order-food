import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './en.json';
import te from './te.json';

export const LANGUAGE_STORAGE_KEY = 'smart_dhaba_lang';
export const SUPPORTED_LANGUAGES = ['en', 'te'];

function getInitialLanguage() {
  if (typeof window === 'undefined') {
    return 'en';
  }
  try {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved && SUPPORTED_LANGUAGES.includes(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted environments
  }
  return 'en';
}

function syncDocumentLanguage(lng) {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = SUPPORTED_LANGUAGES.includes(lng) ? lng : 'en';
  }
}

const initialLanguage = getInitialLanguage();

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    te: { translation: te },
  },
  lng: initialLanguage,
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
  returnNull: false,
  returnEmptyString: false,
});

syncDocumentLanguage(initialLanguage);

i18n.on('languageChanged', (lng) => {
  syncDocumentLanguage(lng);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lng);
    } catch {
      // Ignore storage access errors
    }
  }
});

export default i18n;
