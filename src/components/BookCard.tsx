import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import type { BookItem } from '../types';
import { SafeImage } from './SafeImage';

interface BookCardProps {
  book: BookItem;
  previewOnly?: boolean;
}

export function BookCard({ book, previewOnly = false }: BookCardProps) {
  const { locale, t } = useLanguage();
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const activeImage = book.gallery[activeImageIdx] ?? {
    src: book.coverImage,
    alt: book.coverAlt,
  };

  if (previewOnly) {
    return (
      <article className="group editorial-lift flex flex-col sm:flex-row bg-[#FAF8F4] dark:bg-[#1C1A17] border border-[#DDD5C7] dark:border-[#2E2A25] hover:border-[#1B1917]/35 dark:hover:border-[#F3EFE6]/30 rounded-sm overflow-hidden">
        <div className="sm:w-44 lg:w-48 shrink-0 aspect-[4/3] sm:aspect-auto bg-[#EFE9DE] dark:bg-[#25221E] border-b sm:border-b-0 sm:border-r border-[#DDD5C7] dark:border-[#2E2A25] overflow-hidden">
          <SafeImage
            src={book.coverImage}
            alt={book.coverAlt[locale]}
            fallbackTitle={book.title}
            containerClassName="w-full h-full"
            objectFit="cover"
            className="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        </div>
        <div className="flex flex-col flex-1 p-6">
          <div className="flex items-center gap-2 text-[12px] text-[#5A544B] dark:text-[#B3AB9C] mb-2">
            <span className="font-mono tabular-nums">{book.number}</span>
            <span aria-hidden="true">·</span>
            <span>{book.pageCount} {t.books.pagesUnit}</span>
          </div>
          <h3 className="font-serif text-[22px] leading-snug text-[#1B1917] dark:text-[#F3EFE6] mb-2">
            {book.title}
          </h3>
          <p className="text-[14px] leading-relaxed text-[#5A544B] dark:text-[#B3AB9C] mb-4 flex-1">
            {book.description[locale]}
          </p>
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#DDD5C7]/80 dark:border-[#2E2A25]">
            <div className="flex items-baseline gap-2.5 tabular-nums">
              <span className="text-[14px] text-[#5A544B] dark:text-[#B3AB9C] line-through">
                {book.originalPriceUsd}
              </span>
              <span className="font-serif text-[22px] text-[#1F4A3E] dark:text-[#7EB8A6]">
                {book.promoPriceUsd}
              </span>
            </div>
            <a
              href={book.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group/buy btn-press inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 text-[13px] font-medium text-[#F6F2EA] dark:text-[#131210] bg-[#1F4A3E] dark:bg-[#7EB8A6] hover:bg-[#17382F] dark:hover:bg-[#91C8B7] rounded-sm transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t.books.buyBtn}</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/buy:translate-x-0.5 group-hover/buy:-translate-y-0.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="editorial-lift bg-[#FAF8F4] dark:bg-[#1C1A17] border border-[#DDD5C7] dark:border-[#2E2A25] hover:border-[#1B1917]/30 dark:hover:border-[#F3EFE6]/25 rounded-sm overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Visual column */}
        <div className="lg:col-span-5 flex flex-col bg-[#EFE9DE]/70 dark:bg-[#25221E]/60 border-b lg:border-b-0 lg:border-r border-[#DDD5C7] dark:border-[#2E2A25] p-5 sm:p-6">
          <div className="flex-1 flex items-center justify-center min-h-[260px] sm:min-h-[340px]">
            <div key={activeImage.src} className="page-enter w-full h-full flex items-center justify-center">
              <SafeImage
                src={activeImage.src}
                alt={activeImage.alt[locale]}
                fallbackTitle={book.title}
                containerClassName="w-full h-full max-h-[460px] rounded-sm flex items-center justify-center"
                objectFit="contain"
              />
            </div>
          </div>

          {book.gallery.length > 1 && (
            <div className="mt-5 pt-4 border-t border-[#DDD5C7] dark:border-[#2E2A25] flex items-center gap-3 overflow-x-auto">
              {book.gallery.map((item, idx) => (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  aria-label={`${idx === 0 ? t.books.coverLabel : `${t.books.previewLabel} ${idx}`} — ${book.title}`}
                  aria-pressed={activeImageIdx === idx}
                  className={`btn-press relative w-16 h-16 shrink-0 rounded-sm overflow-hidden border transition-[border-color,opacity,transform] duration-200 cursor-pointer ${
                    activeImageIdx === idx
                      ? 'border-[#1F4A3E] dark:border-[#7EB8A6] ring-1 ring-[#1F4A3E] dark:ring-[#7EB8A6]'
                      : 'border-[#DDD5C7] dark:border-[#2E2A25] opacity-75 hover:opacity-100'
                  }`}
                >
                  <SafeImage
                    src={item.src}
                    alt={item.alt[locale]}
                    fallbackTitle={String(idx + 1)}
                    containerClassName="w-full h-full"
                    objectFit="cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details column */}
        <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px] text-[#5A544B] dark:text-[#B3AB9C] mb-3">
              <span className="font-mono tabular-nums">{book.number}</span>
              <span aria-hidden="true">·</span>
              <span>{book.format[locale]}</span>
            </div>

            <h2 className="font-serif text-[clamp(1.75rem,3vw,2.35rem)] leading-[1.15] text-[#1B1917] dark:text-[#F3EFE6]">
              {book.title}
            </h2>

            {book.tagline && (
              <p className="mt-2 font-serif italic text-[18px] text-[#1F4A3E] dark:text-[#7EB8A6]">
                {book.tagline[locale]}
              </p>
            )}

            <p className="mt-4 text-[15px] leading-relaxed text-[#5A544B] dark:text-[#B3AB9C]">
              {book.description[locale]}
            </p>
          </div>

          {/* Pricing + purchase block */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 py-5 border-y border-[#DDD5C7] dark:border-[#2E2A25]">
            <div className="flex items-baseline gap-3 tabular-nums">
              <span className="text-[16px] text-[#5A544B] dark:text-[#B3AB9C] line-through">
                {book.originalPriceUsd}
              </span>
              <span className="font-serif text-[32px] leading-none text-[#1B1917] dark:text-[#F3EFE6]">
                {book.promoPriceUsd}
              </span>
            </div>

            <a
              href={book.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group/buy btn-press inline-flex items-center justify-center gap-2 min-h-[46px] px-7 py-2.5 text-[14px] font-medium text-[#F6F2EA] dark:text-[#131210] bg-[#1F4A3E] dark:bg-[#7EB8A6] hover:bg-[#17382F] dark:hover:bg-[#91C8B7] rounded-sm transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t.books.buyBtn}</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover/buy:translate-x-0.5 group-hover/buy:-translate-y-0.5" aria-hidden="true" />
            </a>
          </div>

          {/* Book 1 files breakdown */}
          {book.files && book.files.length > 0 && (
            <div>
              <h3 className="text-[13px] font-semibold text-[#1B1917] dark:text-[#F3EFE6] mb-3">
                {t.books.filesTitle}
              </h3>
              <ul className="divide-y divide-[#DDD5C7]/70 dark:divide-[#2E2A25] border-y border-[#DDD5C7]/70 dark:border-[#2E2A25]">
                {book.files.map((file, idx) => (
                  <li
                    key={file.name.fr}
                    className="py-2.5 flex items-center justify-between gap-4 text-[14px]"
                  >
                    <span className="text-[#1B1917] dark:text-[#F3EFE6]">
                      <span className="font-mono text-[12px] text-[#5A544B] dark:text-[#B3AB9C] mr-3 tabular-nums">
                        0{idx + 1}
                      </span>
                      {file.name[locale]}
                    </span>
                    <span className="text-[13px] tabular-nums text-[#5A544B] dark:text-[#B3AB9C] whitespace-nowrap">
                      {file.pages} {t.books.pagesUnit}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Book 2 method summary */}
          {book.method && (
            <div>
              <h3 className="text-[13px] font-semibold text-[#1B1917] dark:text-[#F3EFE6] mb-1.5">
                {t.books.methodTitle} {book.method.label}
              </h3>
              <p className="text-[14px] text-[#5A544B] dark:text-[#B3AB9C]">
                {book.method.summary[locale]}
              </p>
            </div>
          )}

          {/* Book 2 learnings & included */}
          {book.learnings && book.included && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h3 className="text-[13px] font-semibold text-[#1B1917] dark:text-[#F3EFE6] mb-3">
                  {t.books.learningsTitle}
                </h3>
                <ul className="space-y-2 text-[14px] text-[#5A544B] dark:text-[#B3AB9C]">
                  {book.learnings[locale].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="mt-2 w-1 h-1 rounded-full bg-[#1F4A3E] dark:bg-[#7EB8A6] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-5">
                <div>
                  <h3 className="text-[13px] font-semibold text-[#1B1917] dark:text-[#F3EFE6] mb-3">
                    {t.books.includedTitle}
                  </h3>
                  <ul className="space-y-2 text-[14px] text-[#5A544B] dark:text-[#B3AB9C]">
                    {book.included[locale].map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span aria-hidden="true" className="mt-2 w-1 h-1 rounded-full bg-[#1F4A3E] dark:bg-[#7EB8A6] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {book.audience && (
                  <div>
                    <h3 className="text-[13px] font-semibold text-[#1B1917] dark:text-[#F3EFE6] mb-2">
                      {t.books.audienceTitle}
                    </h3>
                    <p className="text-[14px] leading-relaxed text-[#5A544B] dark:text-[#B3AB9C]">
                      {book.audience[locale].join(' · ')}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Book 2 FAQ */}
          {book.faq && book.faq.length > 0 && (
            <div className="pt-4 border-t border-[#DDD5C7] dark:border-[#2E2A25]">
              <h3 className="text-[13px] font-semibold text-[#1B1917] dark:text-[#F3EFE6] mb-3">
                {t.books.faqTitle}
              </h3>
              <div className="divide-y divide-[#DDD5C7]/70 dark:divide-[#2E2A25]">
                {book.faq.map((entry, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div key={entry.question.fr} className="py-2.5">
                      <button
                        type="button"
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between gap-4 text-left py-1 text-[14px] font-medium text-[#1B1917] dark:text-[#F3EFE6] cursor-pointer"
                      >
                        <span>{entry.question[locale]}</span>
                        <ChevronDown
                          className={`w-4 h-4 shrink-0 text-[#5A544B] dark:text-[#B3AB9C] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <p className="pt-2 pb-1 text-[14px] leading-relaxed text-[#5A544B] dark:text-[#B3AB9C]">
                          {entry.answer[locale]}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
