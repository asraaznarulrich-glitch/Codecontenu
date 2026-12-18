import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { BriefForm } from '../components/BriefForm';
import { CollaborationTermsSection } from '../components/CollaborationTermsSection';
import { SectionHeading } from '../components/SectionHeading';
import { ServiceCard } from '../components/ServiceCard';
import { ServiceWalkthroughSection } from '../components/ServiceWalkthroughSection';
import { useLanguage } from '../contexts/LanguageContext';
import { PROCESS_STEPS, SERVICE_FAQ, SERVICES } from '../data/services';

interface ServicesPageProps {
  initialBriefServiceId?: string;
  initialViewServiceId?: string;
}

export function ServicesPage({
  initialBriefServiceId,
  initialViewServiceId,
}: ServicesPageProps) {
  const { locale, t } = useLanguage();
  const [selectedServiceId, setSelectedServiceId] = useState<string | undefined>(
    initialBriefServiceId
  );
  const [activeWalkthroughId, setActiveWalkthroughId] = useState<string>(
    initialViewServiceId || SERVICES[0].id
  );
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const briefSectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (initialBriefServiceId) {
      setSelectedServiceId(initialBriefServiceId);
      setActiveWalkthroughId(initialBriefServiceId);
      setTimeout(() => {
        briefSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    }
  }, [initialBriefServiceId]);

  useEffect(() => {
    if (initialViewServiceId) {
      setActiveWalkthroughId(initialViewServiceId);
      setTimeout(() => {
        document.getElementById('service-steps')?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }, 120);
    }
  }, [initialViewServiceId]);

  const handleSelectBrief = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    setActiveWalkthroughId(serviceId);
    briefSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleViewService = (serviceId: string) => {
    setActiveWalkthroughId(serviceId);
    setTimeout(() => {
      document.getElementById('service-steps')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 40);
  };

  const activeService =
    SERVICES.find((s) => s.id === activeWalkthroughId) ?? SERVICES[0];

  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-12 sm:pt-16 lg:pt-20 pb-8">
      <div className="pb-10 border-b border-[#DDD5C7] dark:border-[#2E2A25]">
        <p className="text-[13px] text-[#5A544B] dark:text-[#B3AB9C] mb-4">
          {t.services.eyebrow}
        </p>
        <SectionHeading
          as="h1"
          prefix={t.services.titlePrefix}
          italicWord={t.services.titleItalic}
          subtitle={t.services.intro}
        />

        <div className="mt-8 p-5 sm:p-6 bg-[#EFE9DE]/75 dark:bg-[#1C1A17] border border-[#DDD5C7] dark:border-[#2E2A25] rounded-sm max-w-3xl">
          <p className="text-[13px] font-semibold text-[#1F4A3E] dark:text-[#7EB8A6] mb-1">
            {t.services.principleLabel}
          </p>
          <p className="text-[14.5px] leading-relaxed text-[#1B1917] dark:text-[#F3EFE6]">
            {t.services.principleText}
          </p>
        </div>
      </div>

      {/* 8 Services grid — clickable cards with dual buttons */}
      <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        {SERVICES.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            isActive={service.id === activeService.id}
            onSelectBrief={handleSelectBrief}
            onViewService={handleViewService}
          />
        ))}
      </div>

      {/* Section 01: Interactive step-by-step web-style screens for the selected service */}
      <ServiceWalkthroughSection
        activeService={activeService}
        onSelectService={(id) => setActiveWalkthroughId(id)}
        onSendBrief={handleSelectBrief}
      />

      {/* Section 02: How it works — 4 steps */}
      <section className="mt-20 sm:mt-24 pt-14 border-t border-[#DDD5C7] dark:border-[#2E2A25]">
        <SectionHeading
          number={t.services.processNumber}
          prefix={t.services.processPrefix}
          italicWord={t.services.processItalic}
          className="mb-10"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PROCESS_STEPS.map((step) => (
            <div key={step.number} className="space-y-2.5">
              <p className="font-mono text-[12px] tabular-nums text-[#1F4A3E] dark:text-[#7EB8A6]">
                {step.number}
              </p>
              <h3 className="font-serif text-[21px] leading-snug text-[#1B1917] dark:text-[#F3EFE6]">
                {step.title[locale]}
              </h3>
              <p className="text-[14px] leading-relaxed text-[#5A544B] dark:text-[#B3AB9C]">
                {step.description[locale]}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 03: Services FAQ */}
      <section className="mt-20 sm:mt-24 pt-14 border-t border-[#DDD5C7] dark:border-[#2E2A25] grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4">
          <SectionHeading
            number={t.services.faqNumber}
            prefix={t.services.faqPrefix}
            italicWord={t.services.faqItalic}
          />
        </div>
        <div className="lg:col-span-8 divide-y divide-[#DDD5C7] dark:divide-[#2E2A25] border-y border-[#DDD5C7] dark:border-[#2E2A25]">
          {SERVICE_FAQ.map((item, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div key={item.question.fr} className="py-4">
                <button
                  type="button"
                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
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
      </section>

      {/* Collaboration terms */}
      <CollaborationTermsSection number="04" embedded />

      {/* Project brief form */}
      <section
        ref={briefSectionRef}
        id="brief"
        className="scroll-mt-24 mt-20 sm:mt-24 pt-14 border-t border-[#DDD5C7] dark:border-[#2E2A25] grid grid-cols-1 lg:grid-cols-12 gap-10"
      >
        <div className="lg:col-span-4">
          <SectionHeading
            number="05"
            prefix={t.services.briefPrefix}
            italicWord={t.services.briefItalic}
            subtitle={t.services.briefIntro}
          />
        </div>
        <div className="lg:col-span-8">
          <BriefForm preselectedServiceId={selectedServiceId} />
        </div>
      </section>
    </div>
  );
}
