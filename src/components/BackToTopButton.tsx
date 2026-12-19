import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export function BackToTopButton() {
  const { locale } = useLanguage();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 480);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!show) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'auto' })}
      aria-label={locale === 'fr' ? 'Revenir en haut de la page' : 'Back to top'}
      className="fixed bottom-[88px] right-5 sm:bottom-[98px] sm:right-7 z-30 h-11 w-11 inline-flex items-center justify-center rounded-sm bg-[#FAF8F4] dark:bg-[#1C1A17] border border-[#DDD5C7] dark:border-[#2E2A25] text-[#1B1917] dark:text-[#F3EFE6] hover:border-[#1F4A3E] dark:hover:border-[#7EB8A6] hover:text-[#1F4A3E] dark:hover:text-[#7EB8A6] shadow-sm cursor-pointer transition-colors"
    >
      <ArrowUp className="w-4 h-4" aria-hidden="true" />
    </button>
  );
}
