import { useState } from 'react';
import { Code2, Compass, LayoutGrid, Rocket } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { WORK_METHOD_STEPS, type WorkMethodStep } from '../data/commercial';
import { SectionHeading } from './SectionHeading';

function StepIcon({
  icon,
  active,
}: {
  icon: WorkMethodStep['icon'];
  active: boolean;
}) {
  const cls = `w-5 h-5 transition-colors duration-200 ${
    active
      ? 'text-[#F6F2EA] dark:text-[#131210]'
      : 'text-[#1F4A3E] dark:text-[#7EB8A6]'
  }`;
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
  const [activeStep, setActiveStep] = useState(0);
  const progressRatio =
    WORK_METHOD_STEPS.length > 1 ? activeStep / (WORK_METHOD_STEPS.length - 1) : 1;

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
          {/* Desktop progression track */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[21px] left-12 right-12 h-px bg-[#DDD5C7] dark:bg-[#2E2A25]"
          >
            <div
              className="h-full bg-[#1F4A3E] dark:bg-[#7EB8A6] origin-left transition-transform duration-300 ease-out"
              style={{ transform: `scaleX(${progressRatio})` }}
            />
          </div>

          {WORK_METHOD_STEPS.map((step, idx) => {
            const isHighlighted = idx === activeStep;
            const isReached = idx <= activeStep;
            return (
              <button
                key={step.number}
                type="button"
                onClick={() => setActiveStep(idx)}
                onMouseEnter={() => setActiveStep(idx)}
                aria-pressed={isHighlighted}
                className="group relative flex flex-col gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F4A3E] dark:focus-visible:outline-[#7EB8A6] rounded-sm"
              >
                <div className="flex items-center gap-3.5 relative z-10">
                  <div
                    className={`w-11 h-11 rounded-sm border inline-flex items-center justify-center shrink-0 transition-[background-color,border-color,transform] duration-200 ${
                      isHighlighted
                        ? 'bg-[#1F4A3E] dark:bg-[#7EB8A6] border-[#1F4A3E] dark:border-[#7EB8A6] -translate-y-0.5'
                        : isReached
                          ? 'bg-[#FAF8F4] dark:bg-[#131210] border-[#1F4A3E]/50 dark:border-[#7EB8A6]/50'
                          : 'bg-[#FAF8F4] dark:bg-[#131210] border-[#DDD5C7] dark:border-[#2E2A25] group-hover:border-[#1F4A3E]/40 dark:group-hover:border-[#7EB8A6]/40'
                    }`}
                  >
                    <StepIcon icon={step.icon} active={isHighlighted} />
                  </div>
                  <span
                    className={`font-mono text-[12px] tabular-nums transition-colors duration-200 ${
                      isHighlighted
                        ? 'text-[#1F4A3E] dark:text-[#7EB8A6]'
                        : 'text-[#5A544B] dark:text-[#B3AB9C]'
                    }`}
                  >
                    {step.number}
                  </span>
                </div>

                <div>
                  <h3
                    className={`font-serif text-[22px] leading-snug mb-2 transition-colors duration-200 ${
                      isHighlighted
                        ? 'text-[#1F4A3E] dark:text-[#7EB8A6]'
                        : 'text-[#1B1917] dark:text-[#F3EFE6]'
                    }`}
                  >
                    {step.title[locale]}
                  </h3>
                  <p className="text-[14.5px] leading-relaxed text-[#5A544B] dark:text-[#B3AB9C]">
                    {step.description[locale]}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
