import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';
import type { RoutePath } from '../types';

interface HeaderProps {
  currentRoute: RoutePath;
  onNavigate: (route: RoutePath) => void;
}

const NAV_ITEMS: { route: RoutePath; key: 'portfolio' | 'books' | 'services' | 'socials' | 'contact' }[] = [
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
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, route: RoutePath) => {
    e.preventDefault();
    onNavigate(route);
    setMobileOpen(false);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 h-16 bg-[#F6F2EA]/92 dark:bg-[#131210]/92 backdrop-blur-md border-b border-[#DDD5C7] dark:border-[#2E2A25] transition-colors duration-200">
      <div className="max-w-[1200px] mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Single text wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          aria-current={currentRoute === '/' ? 'page' : undefined}
          className="font-serif text-[21px] leading-none tracking-[-0.02em] text-[#1B1917] dark:text-[#F3EFE6] whitespace-nowrap shrink-0 hover:opacity-80 transition-opacity"
        >
          Code<em className="italic text-[#1F4A3E] dark:text-[#7EB8A6]">contenu</em>
        </a>

        {/* Zone 2: Clean single-line text navigation */}
        <nav aria-label="Navigation principale" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map(({ route, key }) => {
            const active = currentRoute === route;
            return (
              <a
                key={route}
                href={route}
                onClick={(e) => handleLinkClick(e, route)}
                aria-current={active ? 'page' : undefined}
                className={`editorial-underline text-[14px] whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'text-[#1B1917] dark:text-[#F3EFE6] font-medium'
                    : 'text-[#5A544B] dark:text-[#B3AB9C] hover:text-[#1B1917] dark:hover:text-[#F3EFE6]'
                }`}
              >
                {t.nav[key]}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language & theme controls + mobile menu */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label={`${t.nav.switchLangLabel} (${locale === 'fr' ? 'English' : 'Français'})`}
            className="min-h-[40px] px-3 text-[13px] font-medium tabular-nums text-[#1B1917] dark:text-[#F3EFE6] hover:bg-[#EFE9DE] dark:hover:bg-[#25221E] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {locale === 'fr' ? 'FR / EN' : 'EN / FR'}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t.nav.switchToLight : t.nav.switchToDark}
            className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center text-[#1B1917] dark:text-[#F3EFE6] hover:bg-[#EFE9DE] dark:hover:bg-[#25221E] rounded-sm transition-colors shrink-0 cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="w-[17px] h-[17px]" /> : <Moon className="w-[17px] h-[17px]" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="md:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center text-[#1B1917] dark:text-[#F3EFE6] hover:bg-[#EFE9DE] dark:hover:bg-[#25221E] rounded-sm transition-colors shrink-0 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation panel */}
      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Navigation mobile"
          className="md:hidden bg-[#F6F2EA] dark:bg-[#131210] border-b border-[#DDD5C7] dark:border-[#2E2A25] px-5 py-5"
        >
          <ul className="flex flex-col divide-y divide-[#DDD5C7]/70 dark:divide-[#2E2A25]">
            <li>
              <a
                href="/"
                onClick={(e) => handleLinkClick(e, '/')}
                aria-current={currentRoute === '/' ? 'page' : undefined}
                className={`block py-3.5 text-[16px] min-h-[44px] ${
                  currentRoute === '/'
                    ? 'font-medium text-[#1F4A3E] dark:text-[#7EB8A6]'
                    : 'text-[#1B1917] dark:text-[#F3EFE6]'
                }`}
              >
                {t.nav.home}
              </a>
            </li>
            {NAV_ITEMS.map(({ route, key }) => (
              <li key={route}>
                <a
                  href={route}
                  onClick={(e) => handleLinkClick(e, route)}
                  aria-current={currentRoute === route ? 'page' : undefined}
                  className={`block py-3.5 text-[16px] min-h-[44px] ${
                    currentRoute === route
                      ? 'font-medium text-[#1F4A3E] dark:text-[#7EB8A6]'
                      : 'text-[#1B1917] dark:text-[#F3EFE6]'
                  }`}
                >
                  {t.nav[key]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
