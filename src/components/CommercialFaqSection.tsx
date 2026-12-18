import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { COMMERCIAL_FAQ } from '../data/commercial';
import { SectionHeading } from './SectionHeading';

export function CommercialFaqSection({ number = '06' }: { number?: string }) {
  const { locale } = useLanguage();
  const isFr = locale === 'fr';
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="border-t border-[#DDD5C7] dark:border-[#2E2A25] bg-[#EFE9DE]/45 dark:bg-[#1C1A17]/50">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        <div className="lg:col-span-4">
          <SectionHeading
            number={number}
            prefix={isFr ? 'Questions ' : 'Common '}
            italicWord={isFr ? 'fréquentes' : 'questions'}
            subtitle={
              isFr
                ? 'Les réponses essentielles sur les tarifs, les délais et la collaboration.'
                : 'Essential answers on pricing, timelines, and working together.'
            }
          />
        </div>

        <div className="lg:col-span-8 divide-y divide-[#DDD5C7] dark:divide-[#2E2A25] border-y border-[#DDD5C7] dark:border-[#2E2A25]">
          {COMMERCIAL_FAQ.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.question.fr} className="py-4">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 text-left py-1 text-[16px] font-medium text-[#1B1917] dark:text-[#F3EFE6] cursor-pointer"
                >
                  <span>{item.question[locale]}</span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 text-[#5A544B] dark:text-[#B3AB9C] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p className="pt-3 pb-1 text-[14.5px] leading-relaxed text-[#5A544B] dark:text-[#B3AB9C] max-w-2xl">
                    {item.answer[locale]}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
