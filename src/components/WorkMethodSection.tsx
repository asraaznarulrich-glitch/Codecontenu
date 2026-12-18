import { Code2, Compass, LayoutGrid, Rocket } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { WORK_METHOD_STEPS, type WorkMethodStep } from '../data/commercial';
import { SectionHeading } from './SectionHeading';

function StepIcon({ icon }: { icon: WorkMethodStep['icon'] }) {
  const cls = 'w-5 h-5 text-[#1F4A3E] dark:text-[#7EB8A6]';
  switch (icon) {
    case 'compass':
      return <Compass className={cls} aria-hidden="true" />;
    case 'layout':
      return <LayoutGrid className={cls} aria-hidden="true" />;
    case 'code':
      return <Code2 className={cls} aria-hidden="true" />;
    case 'rocket':
      return <Rocket className={cls} aria-hidden="true" />;
  }
}

export function WorkMethodSection({ number = '04' }: { number?: string }) {
  const { locale } = useLanguage();
  const isFr = locale === 'fr';

  return (
    <section className="border-t border-[#DDD5C7] dark:border-[#2E2A25] bg-[#EFE9DE]/45 dark:bg-[#1C1A17]/50">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <SectionHeading
          number={number}
          prefix={isFr ? 'Comment nous ' : 'How we '}
          italicWord={isFr ? 'travaillons' : 'work'}
          subtitle={
            isFr
              ? 'Une méthode en quatre étapes claires, du premier échange jusqu’à la mise en ligne.'
              : 'A clear four-step method guiding every project from first conversation to launch.'
          }
          className="mb-12"
        />

        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Subtle desktop progression line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[21px] left-12 right-12 h-px bg-[#DDD5C7] dark:bg-[#2E2A25]"
          />

          {WORK_METHOD_STEPS.map((step) => (
            <article key={step.number} className="relative flex flex-col gap-4">
              <div className="flex items-center gap-3.5 relative z-10">
                <div className="w-11 h-11 rounded-sm bg-[#FAF8F4] dark:bg-[#131210] border border-[#DDD5C7] dark:border-[#2E2A25] inline-flex items-center justify-center shrink-0">
                  <StepIcon icon={step.icon} />
                </div>
                <span className="font-mono text-[12px] tabular-nums text-[#5A544B] dark:text-[#B3AB9C]">
                  {step.number}
                </span>
              </div>

              <div>
                <h3 className="font-serif text-[22px] leading-snug text-[#1B1917] dark:text-[#F3EFE6] mb-2">
                  {step.title[locale]}
                </h3>
                <p className="text-[14.5px] leading-relaxed text-[#5A544B] dark:text-[#B3AB9C]">
                  {step.description[locale]}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
