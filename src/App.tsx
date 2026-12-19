import { useEffect, useState } from 'react';
import { BackToTopButton } from './components/BackToTopButton';
import { ChatAssistant } from './components/ChatAssistant';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { SERVICES } from './data/services';
import { BooksPage } from './pages/BooksPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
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

interface ResolvedRoute {
  route: RoutePath;
  serviceId?: string;
}

function resolveRoute(pathname: string): ResolvedRoute {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  const serviceMatch = cleaned.match(/^\/services\/([^/]+)$/);
  if (serviceMatch) {
    const candidate = decodeURIComponent(serviceMatch[1]);
    if (SERVICES.some((s) => s.id === candidate)) {
      return { route: '/services', serviceId: candidate };
    }
    return { route: '/services' };
  }
  if (VALID_ROUTES.includes(cleaned as RoutePath)) {
    return { route: cleaned as RoutePath };
  }
  return { route: '/' };
}

function PortfolioShell({
  route,
  activeServiceId,
  briefServiceId,
  onNavigate,
  onNavigateService,
}: {
  route: RoutePath;
  activeServiceId?: string;
  briefServiceId?: string;
  onNavigate: (
    next: RoutePath,
    options?: { briefServiceId?: string; viewServiceId?: string }
  ) => void;
  onNavigateService: (serviceId: string) => void;
}) {
  const { t } = useLanguage();
  const activeService = activeServiceId
    ? SERVICES.find((s) => s.id === activeServiceId)
    : undefined;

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
        <div key={`${route}-${activeServiceId ?? ''}`} className="page-enter">
          {route === '/' && <HomePage onNavigate={onNavigate} />}
          {route === '/portfolio' && <PortfolioPage />}
          {route === '/livres' && <BooksPage />}
          {route === '/services' &&
            (activeService ? (
              <ServiceDetailPage
                service={activeService}
                onNavigate={onNavigate}
                onNavigateService={onNavigateService}
              />
            ) : (
              <ServicesPage
                initialBriefServiceId={briefServiceId}
                onViewService={onNavigateService}
              />
            ))}
          {route === '/reseaux' && <SocialsPage />}
          {route === '/contact' && <ContactPage />}
        </div>
      </main>

      <Footer onNavigate={onNavigate} />
      <BackToTopButton />
      <ChatAssistant />
    </div>
  );
}

export default function App() {
  const initial =
    typeof window !== 'undefined'
      ? resolveRoute(window.location.pathname)
      : { route: '/' as RoutePath };

  const [route, setRoute] = useState<RoutePath>(initial.route);
  const [activeServiceId, setActiveServiceId] = useState<string | undefined>(
    initial.serviceId
  );
  const [briefServiceId, setBriefServiceId] = useState<string | undefined>(undefined);

  useEffect(() => {
    const onPopState = () => {
      const next = resolveRoute(window.location.pathname);
      setRoute(next.route);
      setActiveServiceId(next.serviceId);
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleNavigateService = (serviceId: string) => {
    const targetPath = `/services/${serviceId}`;
    setBriefServiceId(undefined);
    setActiveServiceId(serviceId);
    setRoute('/services');
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  };

  const handleNavigate = (
    next: RoutePath,
    options?: { briefServiceId?: string; viewServiceId?: string }
  ) => {
    if (options?.viewServiceId) {
      handleNavigateService(options.viewServiceId);
      return;
    }

    setActiveServiceId(undefined);
    setBriefServiceId(options?.briefServiceId);
    if (window.location.pathname !== next) {
      window.history.pushState({}, '', next);
    }
    setRoute(next);
    if (!options?.briefServiceId) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
  };

  return (
    <ThemeProvider>
      <LanguageProvider currentRoute={route} serviceId={activeServiceId}>
        <PortfolioShell
          route={route}
          activeServiceId={activeServiceId}
          briefServiceId={briefServiceId}
          onNavigate={handleNavigate}
          onNavigateService={handleNavigateService}
        />
      </LanguageProvider>
    </ThemeProvider>
  );
}
