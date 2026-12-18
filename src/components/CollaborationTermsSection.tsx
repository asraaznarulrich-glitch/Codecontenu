import { Check } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { COLLABORATION_TERMS } from '../data/commercial';
import { SectionHeading } from './SectionHeading';

export function CollaborationTermsSection({
  number = '05',
  embedded = false,
}: {
  number?: string;
  embedded?: boolean;
}) {
  const { locale } = useLanguage();
  const isFr = locale === 'fr';

  const inner = (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
      <div className="lg:col-span-4">
        <SectionHeading
          number={number}
          prefix={isFr ? 'Nos conditions de ' : 'Our terms of '}
          italicWord={isFr ? 'collaboration' : 'collaboration'}
          subtitle={
            isFr
              ? 'Un cadre transparent et rassurant dès le premier jour, sans frais cachés.'
              : 'A transparent, straightforward framework from day one with no hidden terms.'
          }
        />
      </div>

      <div className="lg:col-span-8 bg-[#FAF8F4] dark:bg-[#1C1A17] border border-[#DDD5C7] dark:border-[#2E2A25] rounded-sm p-6 sm:p-8">
        <ul className="divide-y divide-[#DDD5C7]/80 dark:divide-[#2E2A25]">
          {COLLABORATION_TERMS.map((term) => (
            <li key={term.number} className="py-3.5 first:pt-0 last:pb-0 flex items-start gap-3.5">
              <Check
                className="w-4 h-4 mt-1 text-[#1F4A3E] dark:text-[#7EB8A6] shrink-0"
                aria-hidden="true"
              />
              <span className="text-[14.5px] sm:text-[15px] leading-relaxed text-[#1B1917] dark:text-[#F3EFE6]">
                {term.text[locale]}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  if (embedded) {
    return (
      <section className="mt-20 sm:mt-24 pt-14 border-t border-[#DDD5C7] dark:border-[#2E2A25]">
        {inner}
      </section>
    );
  }

  return (
    <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
      {inner}
    </section>
  );
}
