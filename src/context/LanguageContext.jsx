import { createContext, useContext, useEffect, useState } from 'react';

const LS_KEY = 'apmc-lang';
const VALID = ['mr', 'en'];

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      const stored = localStorage.getItem(LS_KEY);
      if (stored && VALID.includes(stored)) return stored;
    } catch {
      // SSR / private-mode guard
    }
    return 'mr';
  });

  useEffect(() => {
    try {
      localStorage.setItem(LS_KEY, lang);
    } catch {
      // ignore write errors
    }
    document.documentElement.lang = lang;
  }, [lang]);

  function setLang(value) {
    if (VALID.includes(value)) setLangState(value);
  }

  function toggle() {
    setLangState((prev) => (prev === 'mr' ? 'en' : 'mr'));
  }

  /**
   * t(value) — resolve a bilingual value to a plain string.
   * - If value is a { mr, en } object → return value[lang] || value.mr || value.en || ''
   * - If value is a string → return as-is
   * - If value is null/undefined → return ''
   */
  function t(value) {
    if (value == null) return '';
    if (typeof value === 'string') return value;
    if (typeof value === 'object') {
      return value[lang] || value.mr || value.en || '';
    }
    return String(value);
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggle, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLang must be used inside LanguageProvider');
  return ctx;
}
