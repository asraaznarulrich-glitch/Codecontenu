import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';
import type { RoutePath } from '../types';

interface HeaderProps {
  currentRoute: RoutePath;
  onNavigate: (route: RoutePath) => void;
}

const NAV_ITEMS: { route: RoutePath; key: 'home' | 'portfolio' | 'books' | 'services' | 'socials' | 'contact' }[] = [
  { route: '/', key: 'home' },
  { route: '/portfolio', key: 'portfolio' },
  { route: '/livres', key: 'books' },
  { route: '/services', key: 'services' },
  { route: '/reseaux', key: 'socials' },
  { route: '/contact', key: 'contact' },
];

export function Header({ currentRoute, onNavigate }: HeaderProps) {
  const { locale, toggleLocale, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentRoute]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, route: RoutePath) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
      e.preventDefault();
      onNavigate(route);
      setMobileOpen(false);
    }
  };

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-40 h-16 bg-[#F6F2EA] dark:bg-[#131210] border-b border-[#DDD5C7] dark:border-[#2E2A25]">
        <div className="max-w-[1200px] mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-6 lg:gap-8">
          {/* Zone 1: Single stable wordmark */}
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            aria-current={currentRoute === '/' ? 'page' : undefined}
            className="font-serif text-[21px] leading-none tracking-[-0.02em] text-[#1B1917] dark:text-[#F3EFE6] whitespace-nowrap shrink-0 hover:opacity-80 transition-opacity"
          >
            Code<em className="italic text-[#1F4A3E] dark:text-[#7EB8A6]">contenu</em>
          </a>

          {/* Zone 2: Constant-weight single-line nav links */}
          <nav
            aria-label="Navigation principale"
            className="hidden md:flex items-center justify-center gap-5 lg:gap-7"
          >
            {NAV_ITEMS.map(({ route, key }) => {
              const active = currentRoute === route;
              return (
                <a
                  key={route}
                  href={route}
                  onClick={(e) => handleLinkClick(e, route)}
                  aria-current={active ? 'page' : undefined}
                  className={`editorial-underline py-1 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'text-[#1F4A3E] dark:text-[#7EB8A6]'
                      : 'text-[#5A544B] dark:text-[#B3AB9C] hover:text-[#1B1917] dark:hover:text-[#F3EFE6]'
                  }`}
                >
                  {t.nav[key]}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Fixed-width utility controls */}
          <div className="flex items-center justify-end gap-1.5 shrink-0">
            <button
              type="button"
              onClick={toggleLocale}
              aria-label={`${t.nav.switchLangLabel} (${locale === 'fr' ? 'English' : 'Français'})`}
              className="h-10 w-[72px] inline-flex items-center justify-center text-[12.5px] font-medium tabular-nums text-[#1B1917] dark:text-[#F3EFE6] hover:bg-[#EFE9DE] dark:hover:bg-[#25221E] rounded-sm whitespace-nowrap shrink-0 cursor-pointer transition-colors"
            >
              {locale === 'fr' ? 'FR / EN' : 'EN / FR'}
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? t.nav.switchToLight : t.nav.switchToDark}
              className="h-10 w-10 inline-flex items-center justify-center text-[#1B1917] dark:text-[#F3EFE6] hover:bg-[#EFE9DE] dark:hover:bg-[#25221E] rounded-sm shrink-0 cursor-pointer transition-colors"
            >
              {theme === 'dark' ? (
                <Sun className="w-[17px] h-[17px]" />
              ) : (
                <Moon className="w-[17px] h-[17px]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
              className="md:hidden h-11 w-11 inline-flex items-center justify-center text-[#1B1917] dark:text-[#F3EFE6] hover:bg-[#EFE9DE] dark:hover:bg-[#25221E] rounded-sm shrink-0 cursor-pointer transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile navigation overlay & drawer */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-30 pt-16">
          <div
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
            className="absolute inset-0 bg-[#131210]/45"
          />
          <nav
            id="mobile-nav"
            aria-label="Navigation mobile"
            className="relative bg-[#F6F2EA] dark:bg-[#131210] border-b border-[#DDD5C7] dark:border-[#2E2A25] px-5 py-4 shadow-lg"
          >
            <ul className="flex flex-col divide-y divide-[#DDD5C7]/70 dark:divide-[#2E2A25]">
              {NAV_ITEMS.map(({ route, key }) => {
                const active = currentRoute === route;
                return (
                  <li key={route}>
                    <a
                      href={route}
                      onClick={(e) => handleLinkClick(e, route)}
                      aria-current={active ? 'page' : undefined}
                      className={`flex items-center justify-between py-3.5 text-[16px] font-medium min-h-[46px] transition-colors ${
                        active
                          ? 'text-[#1F4A3E] dark:text-[#7EB8A6]'
                          : 'text-[#1B1917] dark:text-[#F3EFE6]'
                      }`}
                    >
                      <span>{t.nav[key]}</span>
                      {active && <span className="font-mono text-[11px] opacity-75">—</span>}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      )}
    </>
  );
}
