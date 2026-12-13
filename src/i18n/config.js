import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { resources } from './resources';
import { readPreference } from './language';

export const previewEnabled = import.meta.env.VITE_SITE_PROTECTION === 'true';
// Missing preview credentials must never expose an English public version.
export const englishEnabled = previewEnabled && Boolean(import.meta.env.VITE_SITE_PASSWORD);
let language = 'pl';
try { language = readPreference(window.localStorage, englishEnabled); } catch { /* storage disabled */ }

export const i18nReady = i18n.use(initReactI18next).init({
  resources,
  lng: language,
  fallbackLng: 'pl',
  supportedLngs: englishEnabled ? ['pl', 'en'] : ['pl'],
  defaultNS: 'ui',
  ns: ['ui', 'content'],
  keySeparator: false,
  returnNull: false,
  interpolation: { escapeValue: false }, // React escapes rendered text.
});
function reflectLanguage(lng) {
  document.documentElement.lang = lng;
  try { window.localStorage.setItem('konserwacjawro.language', lng); } catch { /* session-only preference */ }
}
i18n.on('languageChanged', reflectLanguage);
i18nReady.then(() => reflectLanguage(i18n.resolvedLanguage));
export default i18n;
