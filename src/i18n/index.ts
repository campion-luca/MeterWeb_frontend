import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import it from './locales/it/translation.json';
import en from './locales/en/translation.json';
import es from './locales/es/translation.json';
import pt from './locales/pt/translation.json';

i18n
  .use(initReactI18next)
  .init({
    resources: {
      it: { translation: it },
      en: { translation: en },
      es: { translation: es },
      pt: { translation: pt },
    },
    lng: localStorage.getItem('lang') || 'it',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
