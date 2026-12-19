import { ArrowUpRight } from 'lucide-react';
import { SocialIcon } from '../components/BrandIcons';
import { SectionHeading } from '../components/SectionHeading';
import { useLanguage } from '../contexts/LanguageContext';
import { CHARIOW_STORE_URL } from '../data/books';
import { SOCIALS } from '../data/socials';

export function SocialsPage() {
  const { locale, t } = useLanguage();

  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-12 sm:pt-16 lg:pt-20 pb-8">
      <div className="pb-10 border-b border-[#DDD5C7] dark:border-[#2E2A25]">
        <p className="text-[13px] text-[#5A544B] dark:text-[#B3AB9C] mb-4">
          {t.socials.eyebrow}
        </p>
        <SectionHeading
          as="h1"
          prefix={t.socials.titlePrefix}
          italicWord={t.socials.titleItalic}
          subtitle={t.socials.intro}
        />
      </div>

      <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        {SOCIALS.map((channel, idx) => (
          <article
            key={channel.id}
            className="group editorial-lift flex flex-col bg-[#FAF8F4] dark:bg-[#1C1A17] border border-[#DDD5C7] dark:border-[#2E2A25] rounded-sm p-7 hover:border-[#1B1917]/30 dark:hover:border-[#F3EFE6]/30"
          >
            <div className="flex items-center justify-between gap-4 mb-5">
              <div className="flex items-center gap-3 text-[#1B1917] dark:text-[#F3EFE6]">
                <SocialIcon id={channel.id} className="w-5 h-5" />
                <span className="font-mono text-[12px] tabular-nums text-[#5A544B] dark:text-[#B3AB9C]">
                  0{idx + 1}
                </span>
              </div>
              <span className="text-[12.5px] text-[#5A544B] dark:text-[#B3AB9C]">
                {channel.contentFocus[locale]}
              </span>
            </div>

            <h2 className="font-serif text-[28px] leading-tight text-[#1B1917] dark:text-[#F3EFE6]">
              {channel.name}
            </h2>
            <p className="mt-1 font-mono text-[13px] text-[#1F4A3E] dark:text-[#7EB8A6]">
              {channel.handle}
            </p>

            <p className="mt-4 text-[14.5px] leading-relaxed text-[#5A544B] dark:text-[#B3AB9C] flex-1 mb-6">
              {channel.description[locale]}
            </p>

            <a
              href={channel.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn btn-press inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-[14px] font-medium text-[#F6F2EA] dark:text-[#131210] bg-[#1F4A3E] dark:bg-[#7EB8A6] hover:bg-[#17382F] dark:hover:bg-[#91C8B7] rounded-sm transition-colors self-start whitespace-nowrap"
            >
              <span>{t.socials.visitChannel}</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" aria-hidden="true" />
            </a>
          </article>
        ))}
      </div>

      <div className="mt-14 pt-10 border-t border-[#DDD5C7] dark:border-[#2E2A25] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h2 className="font-serif text-[24px] text-[#1B1917] dark:text-[#F3EFE6]">
            {t.socials.alsoBooksTitle}
          </h2>
          <p className="mt-1.5 text-[14.5px] text-[#5A544B] dark:text-[#B3AB9C] max-w-xl">
            {t.socials.alsoBooksBody}
          </p>
        </div>
        <a
          href={CHARIOW_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group/store btn-press inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 text-[14px] font-medium text-[#1B1917] dark:text-[#F3EFE6] border border-[#1B1917]/25 dark:border-[#F3EFE6]/25 hover:border-[#1B1917] dark:hover:border-[#F3EFE6] rounded-sm transition-colors whitespace-nowrap self-start sm:self-center shrink-0"
        >
          <span>{t.socials.alsoBooksCta}</span>
          <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover/store:translate-x-0.5 group-hover/store:-translate-y-0.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
