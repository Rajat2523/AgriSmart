/**
 * AgriSmart - i18n Translation Engine
 */
import { translations } from './translations.js';
import { store } from '../state/store.js';

export class I18nManager {
  constructor() {
    this.currentLang = store.getState().language || 'en';
    store.subscribe((state) => {
      if (state.language !== this.currentLang) {
        this.currentLang = state.language;
        this.updateDOM();
      }
    });
  }

  t(key, fallback = '') {
    const langDict = translations[this.currentLang] || translations.en;
    return langDict[key] || translations.en[key] || fallback || key;
  }

  getLanguage() {
    return this.currentLang;
  }

  getLanguageDetails(langCode = this.currentLang) {
    const map = {
      en: { code: 'en', label: 'English', native: 'English', flag: '🇬🇧' },
      hi: { code: 'hi', label: 'Hindi', native: 'हिंदी', flag: '🇮🇳' },
      pa: { code: 'pa', label: 'Punjabi', native: 'ਪੰਜਾਬੀ', flag: '🌾' },
      mr: { code: 'mr', label: 'Marathi', native: 'मराठी', flag: '🚩' }
    };
    return map[langCode] || map.en;
  }

  setLanguage(langCode) {
    if (translations[langCode]) {
      store.setLanguage(langCode);
      document.documentElement.lang = langCode;
    }
  }

  updateDOM() {
    // Translate text content
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key) {
        el.textContent = this.t(key);
      }
    });

    // Translate placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key) {
        el.placeholder = this.t(key);
      }
    });

    // Translate titles
    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const key = el.getAttribute('data-i18n-title');
      if (key) {
        el.title = this.t(key);
      }
    });

    // Update active language indicator in header
    const langBtnText = document.getElementById('currentLangLabel');
    if (langBtnText) {
      const details = this.getLanguageDetails();
      langBtnText.textContent = `${details.flag} ${details.native}`;
    }
  }
}

export const i18n = new I18nManager();
