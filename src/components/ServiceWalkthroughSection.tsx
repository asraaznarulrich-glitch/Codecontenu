import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { SERVICES } from '../data/services';
import type { ServiceItem } from '../types';
import { SectionHeading } from './SectionHeading';
import { ServiceStepScreen } from './ServiceStepScreen';

interface ServiceWalkthroughSectionProps {
  activeService: ServiceItem;
  onSelectService: (serviceId: string) => void;
  onSendBrief: (serviceId: string) => void;
}

export function ServiceWalkthroughSection({
  activeService,
  onSelectService,
  onSendBrief,
}: ServiceWalkthroughSectionProps) {
  const { locale, t } = useLanguage();
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    setStepIndex(0);
  }, [activeService.id]);

  const currentStep = activeService.steps[stepIndex] ?? activeService.steps[0];
  const formattedEur = new Intl.NumberFormat(locale === 'fr' ? 'fr-FR' : 'en-US').format(
    activeService.priceEur
  );
  const suffix = activeService.priceSuffix ? ` ${activeService.priceSuffix[locale]}` : '';

  return (
    <section
      id="service-steps"
      className="scroll-mt-24 mt-20 sm:mt-24 pt-14 border-t border-[#DDD5C7] dark:border-[#2E2A25]"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <SectionHeading
          number={t.services.walkthroughNumber}
          prefix={t.services.walkthroughPrefix}
          italicWord={t.services.walkthroughItalic}
          subtitle={t.services.walkthroughSubtitle}
        />

        <div className="flex items-center gap-4 text-[13.5px] shrink-0">
          <div className="tabular-nums text-left lg:text-right">
            <span className="block text-[11.5px] text-[#5A544B] dark:text-[#B3AB9C]">
              {t.services.startingFrom}
            </span>
            <span className="font-serif text-[22px] text-[#1B1917] dark:text-[#F3EFE6]">
              {formattedEur} €
              <span className="font-sans text-[12.5px] font-normal text-[#5A544B] dark:text-[#B3AB9C]">
                {suffix}
              </span>
            </span>
          </div>
          <button
            type="button"
            onClick={() => onSendBrief(activeService.id)}
            className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2 text-[13.5px] font-medium text-[#F6F2EA] dark:text-[#131210] bg-[#1F4A3E] dark:bg-[#7EB8A6] hover:bg-[#17382F] dark:hover:bg-[#91C8B7] rounded-sm transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>{t.services.sendBriefBtn}</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Service switcher tabs */}
      <div
        role="tablist"
        aria-label={t.services.walkthroughPrefix + t.services.walkthroughItalic}
        className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#EFE9DE] dark:bg-[#1C1A17] border border-[#DDD5C7] dark:border-[#2E2A25] rounded-sm mb-8"
      >
        {SERVICES.map((service) => {
          const isActive = service.id === activeService.id;
          return (
            <button
              key={service.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectService(service.id)}
              className={`min-h-[38px] px-3 py-1.5 text-[12.5px] font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
                isActive
                  ? 'bg-[#FAF8F4] dark:bg-[#2E2A25] text-[#1B1917] dark:text-[#F3EFE6]'
                  : 'text-[#5A544B] dark:text-[#B3AB9C] hover:text-[#1B1917] dark:hover:text-[#F3EFE6]'
              }`}
            >
              <span className="font-mono text-[11px] opacity-70 mr-1.5 tabular-nums">
                {service.number}
              </span>
              {service.title[locale]}
            </button>
          );
        })}
      </div>

      {/* Active walkthrough stage */}
      <div className="bg-[#FAF8F4] dark:bg-[#1C1A17] border border-[#DDD5C7] dark:border-[#2E2A25] rounded-sm overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left: Step selector + details */}
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6 border-b lg:border-b-0 lg:border-r border-[#DDD5C7] dark:border-[#2E2A25]">
            <div className="space-y-5">
              <div>
                <p className="font-mono text-[12px] tabular-nums text-[#1F4A3E] dark:text-[#7EB8A6] mb-1.5">
                  {activeService.number} · {activeService.title[locale]}
                </p>
                <h3 className="font-serif text-[26px] leading-tight text-[#1B1917] dark:text-[#F3EFE6]">
                  {currentStep.number}. {currentStep.title[locale]}
                </h3>
              </div>

              <p className="text-[14.5px] leading-relaxed text-[#5A544B] dark:text-[#B3AB9C]">
                {currentStep.description[locale]}
              </p>

              <dl className="grid grid-cols-2 gap-4 pt-4 border-t border-[#DDD5C7]/80 dark:border-[#2E2A25]">
                <div>
                  <dt className="text-[11.5px] text-[#5A544B] dark:text-[#B3AB9C] mb-1">
                    {t.services.durationLabel}
                  </dt>
                  <dd className="text-[13.5px] font-medium text-[#1B1917] dark:text-[#F3EFE6] tabular-nums">
                    {currentStep.duration[locale]}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11.5px] text-[#5A544B] dark:text-[#B3AB9C] mb-1">
                    {t.services.deliverableLabel}
                  </dt>
                  <dd className="text-[13.5px] font-medium text-[#1B1917] dark:text-[#F3EFE6]">
                    {currentStep.deliverable[locale]}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Step prev/next controls */}
            <div className="flex items-center justify-between gap-3 pt-4 border-t border-[#DDD5C7]/80 dark:border-[#2E2A25]">
              <button
                type="button"
                onClick={() => setStepIndex((prev) => Math.max(0, prev - 1))}
                disabled={stepIndex === 0}
                aria-label={t.services.prevStep}
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3 text-[13px] font-medium text-[#1B1917] dark:text-[#F3EFE6] border border-[#DDD5C7] dark:border-[#2E2A25] rounded-sm hover:border-[#1B1917] dark:hover:border-[#F3EFE6] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{stepIndex > 0 ? activeService.steps[stepIndex - 1].number : '01'}</span>
              </button>

              <span className="font-mono text-[12px] tabular-nums text-[#5A544B] dark:text-[#B3AB9C]">
                {t.services.stepLabel} {stepIndex + 1} / {activeService.steps.length}
              </span>

              <button
                type="button"
                onClick={() =>
                  setStepIndex((prev) => Math.min(activeService.steps.length - 1, prev + 1))
                }
                disabled={stepIndex === activeService.steps.length - 1}
                aria-label={t.services.nextStep}
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3 text-[13px] font-medium text-[#1B1917] dark:text-[#F3EFE6] border border-[#DDD5C7] dark:border-[#2E2A25] rounded-sm hover:border-[#1B1917] dark:hover:border-[#F3EFE6] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <span>
                  {stepIndex < activeService.steps.length - 1
                    ? activeService.steps[stepIndex + 1].number
                    : activeService.steps[activeService.steps.length - 1].number}
                </span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right: Main large web-style screen preview */}
          <div className="lg:col-span-7 p-5 sm:p-8 bg-[#EFE9DE]/60 dark:bg-[#131210]/70 flex items-center justify-center">
            <div className="w-full aspect-[16/10]">
              <ServiceStepScreen
                step={currentStep}
                serviceTitle={activeService.title[locale]}
              />
            </div>
          </div>
        </div>
      </div>

      {/* 4-screen thumbnail strip */}
      <div className="mt-6">
        <p className="text-[12.5px] font-medium text-[#5A544B] dark:text-[#B3AB9C] mb-3">
          {t.services.allStepsLabel}
        </p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {activeService.steps.map((step, idx) => {
            const isSelected = idx === stepIndex;
            return (
              <button
                key={step.number}
                type="button"
                onClick={() => setStepIndex(idx)}
                aria-pressed={isSelected}
                className={`group text-left rounded-sm p-2 border transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-[#1F4A3E] dark:border-[#7EB8A6] bg-[#FAF8F4] dark:bg-[#1C1A17]'
                    : 'border-[#DDD5C7] dark:border-[#2E2A25] bg-[#FAF8F4]/70 dark:bg-[#1C1A17]/60 hover:border-[#1B1917]/40 dark:hover:border-[#F3EFE6]/40'
                }`}
              >
                <div className="w-full aspect-[16/10] mb-2.5">
                  <ServiceStepScreen
                    step={step}
                    serviceTitle={activeService.title[locale]}
                    compact
                  />
                </div>
                <div className="px-1">
                  <p className="font-mono text-[11px] tabular-nums text-[#5A544B] dark:text-[#B3AB9C]">
                    {step.number} · {step.duration[locale]}
                  </p>
                  <p className="mt-0.5 text-[13px] font-medium text-[#1B1917] dark:text-[#F3EFE6] leading-snug truncate">
                    {step.title[locale]}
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
