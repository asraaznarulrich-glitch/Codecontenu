import { useLanguage } from '../contexts/LanguageContext';
import { VALUE_POINTS } from '../data/commercial';

export function ValuePropositionSection() {
  const { locale } = useLanguage();
  const isFr = locale === 'fr';

  return (
    <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-6 pb-8">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <h2 className="font-serif text-[clamp(1.65rem,2.6vw,2.2rem)] leading-tight text-[#1B1917] dark:text-[#F3EFE6]">
          {isFr ? 'Pourquoi confier votre site à ' : 'Why build with '}
          <em className="italic text-[#1F4A3E] dark:text-[#7EB8A6]">Codecontenu</em>
        </h2>
        <p className="text-[14px] text-[#5A544B] dark:text-[#B3AB9C] max-w-md">
          {isFr
            ? 'Transformer un frein technique ou visuel en un outil clair qui génère des contacts.'
            : 'Turning technical or design friction into a clear digital tool that converts.'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {VALUE_POINTS.map((point) => (
          <article
            key={point.number}
            className="group editorial-lift bg-[#FAF8F4] dark:bg-[#1C1A17] border border-[#DDD5C7] dark:border-[#2E2A25] hover:border-[#1F4A3E]/45 dark:hover:border-[#7EB8A6]/45 rounded-sm p-6 space-y-3"
          >
            <span className="inline-block font-mono text-[12px] tabular-nums text-[#1F4A3E] dark:text-[#7EB8A6] transition-transform duration-200 group-hover:translate-x-0.5">
              {point.number}
            </span>
            <p className="text-[14px] leading-relaxed text-[#5A544B] dark:text-[#B3AB9C]">
              <strong className="font-semibold text-[#1B1917] dark:text-[#F3EFE6]">
                {isFr ? 'Constat : ' : 'Challenge: '}
              </strong>
              {point.problem[locale]}
            </p>
            <p className="text-[14px] leading-relaxed text-[#5A544B] dark:text-[#B3AB9C]">
              <strong className="font-semibold text-[#1B1917] dark:text-[#F3EFE6]">
                {isFr ? 'Solution : ' : 'Solution: '}
              </strong>
              {point.solution[locale]}
            </p>
            <p className="pt-2.5 border-t border-[#DDD5C7]/80 dark:border-[#2E2A25] text-[13.5px] font-medium text-[#1F4A3E] dark:text-[#7EB8A6]">
              {point.benefit[locale]}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
