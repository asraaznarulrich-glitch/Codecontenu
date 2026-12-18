import { ArrowUpRight } from 'lucide-react';
import { BookCard } from '../components/BookCard';
import { SectionHeading } from '../components/SectionHeading';
import { useLanguage } from '../contexts/LanguageContext';
import { BOOKS, CHARIOW_STORE_URL } from '../data/books';

export function BooksPage() {
  const { t } = useLanguage();

  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-12 sm:pt-16 lg:pt-20 pb-8">
      <div className="pb-10 border-b border-[#DDD5C7] dark:border-[#2E2A25] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <p className="text-[13px] text-[#5A544B] dark:text-[#B3AB9C] mb-4">
            {t.books.eyebrow}
          </p>
          <SectionHeading
            as="h1"
            prefix={t.books.titlePrefix}
            italicWord={t.books.titleItalic}
            subtitle={t.books.intro}
          />
          <p className="mt-5 text-[13.5px] text-[#5A544B] dark:text-[#B3AB9C]">
            <strong className="font-semibold text-[#1B1917] dark:text-[#F3EFE6]">
              {t.books.customersProof}
            </strong>
            <span aria-hidden="true" className="mx-2">·</span>
            <span>{t.books.instantDownload}</span>
            <span aria-hidden="true" className="mx-2">·</span>
            <span>{t.books.freePreview}</span>
          </p>
        </div>

        <a
          href={CHARIOW_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-[13.5px] font-medium text-[#1B1917] dark:text-[#F3EFE6] border border-[#1B1917]/25 dark:border-[#F3EFE6]/25 hover:border-[#1B1917] dark:hover:border-[#F3EFE6] rounded-sm transition-colors whitespace-nowrap self-start lg:self-end shrink-0"
        >
          <span>{t.books.storeBtn}</span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>

      <div className="mt-10 sm:mt-12 space-y-10 sm:space-y-12">
        {BOOKS.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>

      <p className="mt-10 pt-6 border-t border-[#DDD5C7] dark:border-[#2E2A25] text-[13.5px] text-[#5A544B] dark:text-[#B3AB9C]">
        {t.books.currencyNote}
      </p>
    </div>
  );
}
