import { ArrowUpRight } from 'lucide-react';
import { CHARIOW_STORE_URL } from '../data/books';
import { CONTACT_EMAIL, SOCIALS } from '../data/socials';
import { useLanguage } from '../contexts/LanguageContext';
import type { RoutePath } from '../types';
import { SocialIcon } from './BrandIcons';

interface FooterProps {
  onNavigate: (route: RoutePath) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const { t } = useLanguage();

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, route: RoutePath) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="border-t border-[#DDD5C7] dark:border-[#2E2A25] bg-[#EFE9DE]/55 dark:bg-[#1C1A17]/70 mt-24">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          <div className="md:col-span-5 space-y-4">
            <a
              href="/"
              onClick={(e) => handleNav(e, '/')}
              className="inline-block font-serif text-2xl tracking-[-0.02em] text-[#1B1917] dark:text-[#F3EFE6]"
            >
              Code<em className="italic text-[#1F4A3E] dark:text-[#7EB8A6]">contenu</em>
            </a>
            <p className="text-[14px] leading-relaxed text-[#5A544B] dark:text-[#B3AB9C] max-w-sm">
              {t.footer.tagline}
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-[#5A544B] dark:text-[#B3AB9C]">
              <span>{t.footer.location}</span>
              <span aria-hidden="true">·</span>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="editorial-underline text-[#1B1917] dark:text-[#F3EFE6]"
              >
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-sans text-[13px] font-semibold text-[#1B1917] dark:text-[#F3EFE6] mb-4">
              {t.footer.navigationTitle}
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#5A544B] dark:text-[#B3AB9C]">
              {(['/', '/portfolio', '/livres', '/services', '/reseaux', '/contact'] as RoutePath[]).map((route) => {
                const labelMap: Record<RoutePath, string> = {
                  '/': t.nav.home,
                  '/portfolio': t.nav.portfolio,
                  '/livres': t.nav.books,
                  '/services': t.nav.services,
                  '/reseaux': t.nav.socials,
                  '/contact': t.nav.contact,
                };
                return (
                  <li key={route}>
                    <a
                      href={route}
                      onClick={(e) => handleNav(e, route)}
                      className="editorial-underline hover:text-[#1B1917] dark:hover:text-[#F3EFE6] transition-colors"
                    >
                      {labelMap[route]}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-sans text-[13px] font-semibold text-[#1B1917] dark:text-[#F3EFE6] mb-4">
              {t.footer.channelsTitle}
            </h3>
            <div className="flex flex-wrap gap-3 mb-5">
              {SOCIALS.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.name} (${social.handle})`}
                  className="inline-flex items-center gap-2 min-h-[42px] px-3.5 border border-[#DDD5C7] dark:border-[#2E2A25] bg-[#FAF8F4] dark:bg-[#131210] text-[13px] font-medium text-[#1B1917] dark:text-[#F3EFE6] hover:border-[#1F4A3E] dark:hover:border-[#7EB8A6] hover:text-[#1F4A3E] dark:hover:text-[#7EB8A6] transition-colors rounded-sm"
                >
                  <SocialIcon id={social.id} className="w-4 h-4 shrink-0" />
                  <span>{social.name}</span>
                </a>
              ))}
            </div>
            <a
              href={CHARIOW_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#1F4A3E] dark:text-[#7EB8A6] editorial-underline"
            >
              <span>{t.footer.storeLink}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#DDD5C7] dark:border-[#2E2A25] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-[12px] text-[#5A544B] dark:text-[#B3AB9C]">
          <p>{t.footer.copyright}</p>
          <p>{t.footer.privacyLine}</p>
        </div>
      </div>
    </footer>
  );
}
