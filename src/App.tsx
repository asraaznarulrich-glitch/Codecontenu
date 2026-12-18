import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { BooksPage } from './pages/BooksPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ServicesPage } from './pages/ServicesPage';
import { SocialsPage } from './pages/SocialsPage';
import type { RoutePath } from './types';

const VALID_ROUTES: RoutePath[] = [
  '/',
  '/portfolio',
  '/livres',
  '/services',
  '/reseaux',
  '/contact',
];

function resolveRoute(pathname: string): RoutePath {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  return VALID_ROUTES.includes(cleaned as RoutePath) ? (cleaned as RoutePath) : '/';
}

function PortfolioShell({
  route,
  briefServiceId,
  viewServiceId,
  onNavigate,
}: {
  route: RoutePath;
  briefServiceId?: string;
  viewServiceId?: string;
  onNavigate: (
    next: RoutePath,
    options?: { briefServiceId?: string; viewServiceId?: string }
  ) => void;
}) {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F2EA] text-[#1B1917] dark:bg-[#131210] dark:text-[#F3EFE6] transition-colors duration-200">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2.5 focus:bg-[#1F4A3E] focus:text-[#F6F2EA] dark:focus:bg-[#7EB8A6] dark:focus:text-[#131210] focus:rounded-sm focus:text-sm focus:font-medium"
      >
        {t.skipToContent}
      </a>

      <Header currentRoute={route} onNavigate={onNavigate} />

      <main id="main-content" className="flex-1 pt-16">
        {route === '/' && <HomePage onNavigate={onNavigate} />}
        {route === '/portfolio' && <PortfolioPage />}
        {route === '/livres' && <BooksPage />}
        {route === '/services' && (
          <ServicesPage
            initialBriefServiceId={briefServiceId}
            initialViewServiceId={viewServiceId}
          />
        )}
        {route === '/reseaux' && <SocialsPage />}
        {route === '/contact' && <ContactPage />}
      </main>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}

export default function App() {
  const [route, setRoute] = useState<RoutePath>(() =>
    typeof window !== 'undefined' ? resolveRoute(window.location.pathname) : '/'
  );
  const [briefServiceId, setBriefServiceId] = useState<string | undefined>(undefined);
  const [viewServiceId, setViewServiceId] = useState<string | undefined>(undefined);

  useEffect(() => {
    const onPopState = () => {
      setRoute(resolveRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleNavigate = (
    next: RoutePath,
    options?: { briefServiceId?: string; viewServiceId?: string }
  ) => {
    setBriefServiceId(options?.briefServiceId);
    setViewServiceId(options?.viewServiceId);
    if (window.location.pathname !== next) {
      window.history.pushState({}, '', next);
    }
    setRoute(next);
    if (!options?.briefServiceId && !options?.viewServiceId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <ThemeProvider>
      <LanguageProvider currentRoute={route}>
        <PortfolioShell
          route={route}
          briefServiceId={briefServiceId}
          viewServiceId={viewServiceId}
          onNavigate={handleNavigate}
        />
      </LanguageProvider>
    </ThemeProvider>
  );
}
