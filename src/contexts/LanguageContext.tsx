import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { SERVICES } from '../data/services';
import { TRANSLATIONS, type Translations } from '../data/translations';
import type { Locale, RoutePath } from '../types';

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

const STORAGE_KEY = 'codecontenu-lang';

function readInitialLocale(): Locale {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'fr') return saved;
  } catch {
    // Ignore storage access errors
  }
  return 'fr';
}

export function LanguageProvider({
  children,
  currentRoute,
  serviceId,
}: {
  children: ReactNode;
  currentRoute: RoutePath;
  serviceId?: string;
}) {
  const [locale, setLocaleState] = useState<Locale>(readInitialLocale);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage access errors
    }
  };

  const toggleLocale = () => {
    setLocale(locale === 'fr' ? 'en' : 'fr');
  };

  const t = TRANSLATIONS[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
    const matchedService = serviceId
      ? SERVICES.find((s) => s.id === serviceId)
      : undefined;

    const meta = t.meta[currentRoute] ?? t.meta['/'];
    const resolvedTitle = matchedService
      ? `${matchedService.title[locale]} — Codecontenu`
      : meta.title;
    const resolvedDesc = matchedService
      ? matchedService.summary[locale]
      : meta.description;
    const ogTitleValue = matchedService
      ? `${matchedService.title[locale]} — Codecontenu`
      : (meta.ogTitle ?? meta.title);
    const ogDescValue = matchedService
      ? matchedService.summary[locale]
      : (meta.ogDescription ?? meta.description);

    document.title = resolvedTitle;

    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', resolvedDesc);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', ogTitleValue);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', ogDescValue);

    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    if (twitterTitle) twitterTitle.setAttribute('content', ogTitleValue);

    const twitterDesc = document.querySelector('meta[name="twitter:description"]');
    if (twitterDesc) twitterDesc.setAttribute('content', ogDescValue);

    const canonicalPath = matchedService
      ? `/services/${matchedService.id}`
      : currentRoute === '/'
        ? '/'
        : currentRoute;
    const canonicalUrl = `https://codecontenu1.netlify.app${canonicalPath}`;
    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) canonicalEl.setAttribute('href', canonicalUrl);

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', canonicalUrl);

    const twitterUrl = document.querySelector('meta[name="twitter:url"]');
    if (twitterUrl) twitterUrl.setAttribute('content', canonicalUrl);

    const ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) ogLocale.setAttribute('content', locale === 'fr' ? 'fr_FR' : 'en_US');
  }, [locale, currentRoute, serviceId, t]);

  return (
    <LanguageContext.Provider value={{ locale, setLocale, toggleLocale, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
