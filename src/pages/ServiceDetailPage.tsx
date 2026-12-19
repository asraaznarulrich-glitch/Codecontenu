import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Eye, MessageCircle } from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { SectionHeading } from '../components/SectionHeading';
import { ServiceStepScreen } from '../components/ServiceStepScreen';
import { useLanguage } from '../contexts/LanguageContext';
import { SERVICE_DEEP_DIVES } from '../data/serviceDetails';
import { SERVICES } from '../data/services';
import { buildWhatsAppUrl } from '../data/socials';
import type { RoutePath, ServiceItem } from '../types';

const SERVICE_HERO_IMAGES: Record<string, { src: string; alt: { fr: string; en: string } }> = {
  'site-vitrine': {
    src: '/src/assets/images/offer_site_vitrine_v2_1797704003445.jpg',
    alt: {
      fr: 'Ordinateur portable sur un bureau en travertin présentant un site vitrine d’entreprise lumineux et structuré',
      en: 'Laptop on a travertine desk presenting a bright, structured business showcase website',
    },
  },
  'page-de-vente': {
    src: '/src/assets/images/offer_landing_page_v2_1797704003750.jpg',
    alt: {
      fr: 'Ordinateur portable et smartphone côte à côte affichant une landing page de conversion épurée',
      en: 'Laptop and smartphone side by side displaying a sleek conversion landing page',
    },
  },
};

interface ServiceDetailPageProps {
  service: ServiceItem;
  onNavigate: (
    route: RoutePath,
    options?: { briefServiceId?: string; viewServiceId?: string }
  ) => void;
  onNavigateService: (serviceId: string) => void;
}

export function ServiceDetailPage({
  service,
  onNavigate,
  onNavigateService,
}: ServiceDetailPageProps) {
  const { locale, t } = useLanguage();
  const isFr = locale === 'fr';
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    setStepIndex(0);
  }, [service.id]);

  const deepDive = SERVICE_DEEP_DIVES[service.id];
  const currentStep = service.steps[stepIndex] ?? service.steps[0];
  const formattedEur = new Intl.NumberFormat(isFr ? 'fr-FR' : 'en-US').format(service.priceEur);
  const suffix = service.priceSuffix ? ` ${service.priceSuffix[locale]}` : '';

  const relatedServices = (deepDive?.relatedIds ?? [])
    .map((id) => SERVICES.find((s) => s.id === id))
    .filter((item): item is ServiceItem => Boolean(item));

  const whatsappUrl = buildWhatsAppUrl(
    isFr
      ? `Bonjour Codecontenu, je viens de consulter le détail du service « ${service.title.fr} » (à partir de ${formattedEur} €) et j’aimerais échanger sur mon projet.`
      : `Hello Codecontenu, I just reviewed the details for "${service.title.en}" (starting at €${formattedEur}) and would like to discuss my project.`
  );

  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-10">
      {/* Breadcrumb back */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onNavigate('/services')}
          className="group/back inline-flex items-center gap-2 text-[13.5px] font-medium text-[#5A544B] dark:text-[#B3AB9C] hover:text-[#1B1917] dark:hover:text-[#F3EFE6] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover/back:-translate-x-0.5" aria-hidden="true" />
          <span>{isFr ? 'Retour aux services' : 'Back to services'}</span>
        </button>

        <div className="flex items-center gap-2 text-[12.5px] text-[#5A544B] dark:text-[#B3AB9C]">
          <span className="font-mono tabular-nums">{service.number}</span>
          <span aria-hidden="true">·</span>
          <span>{service.timeline[locale]}</span>
        </div>
      </div>

      {/* Hero header */}
      <header className="pb-12 border-b border-[#DDD5C7] dark:border-[#2E2A25] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
        <div className="lg:col-span-8">
          <h1 className="font-serif font-normal text-[clamp(2.35rem,4.4vw,3.75rem)] leading-[1.06] tracking-[-0.02em] text-[#1B1917] dark:text-[#F3EFE6]">
            {service.title[locale]}
          </h1>
          <p className="mt-5 text-[16px] sm:text-[17.5px] leading-[1.65] text-[#5A544B] dark:text-[#B3AB9C] max-w-[60ch]">
            {service.summary[locale]}
          </p>
        </div>

        <div className="lg:col-span-4 bg-[#FAF8F4] dark:bg-[#1C1A17] border border-[#DDD5C7] dark:border-[#2E2A25] rounded-sm p-6 space-y-4">
          <div className="flex items-baseline justify-between gap-3">
            <div>
              <p className="text-[12px] text-[#5A544B] dark:text-[#B3AB9C]">
                {t.services.startingFrom}
              </p>
              <p className="font-serif text-[30px] leading-tight text-[#1B1917] dark:text-[#F3EFE6] tabular-nums">
                {formattedEur} €
                <span className="font-sans text-[13px] font-normal text-[#5A544B] dark:text-[#B3AB9C]">
                  {suffix}
                </span>
              </p>
            </div>
            <p className="text-[12px] text-[#5A544B] dark:text-[#B3AB9C] tabular-nums text-right">
              {t.services.approxLabel} {service.priceFcfaLabel}
              {suffix}
            </p>
          </div>

          <div className="flex flex-col gap-2.5 pt-3 border-t border-[#DDD5C7]/80 dark:border-[#2E2A25]">
            <button
              type="button"
              onClick={() => onNavigate('/services', { briefServiceId: service.id })}
              className="group/brief btn-press w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 text-[13.5px] font-medium text-[#F6F2EA] dark:text-[#131210] bg-[#1F4A3E] dark:bg-[#7EB8A6] hover:bg-[#17382F] dark:hover:bg-[#91C8B7] rounded-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{t.services.sendBriefBtn}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/brief:translate-x-0.5" aria-hidden="true" />
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/wa btn-press w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 text-[13.5px] font-medium text-[#1B1917] dark:text-[#F3EFE6] border border-[#1B1917]/25 dark:border-[#F3EFE6]/25 hover:border-[#1F4A3E] dark:hover:border-[#7EB8A6] hover:text-[#1F4A3E] dark:hover:text-[#7EB8A6] rounded-sm transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 transition-transform duration-200 group-hover/wa:scale-110" aria-hidden="true" />
              <span>{isFr ? 'Discuter sur WhatsApp' : 'Chat on WhatsApp'}</span>
            </a>
          </div>
        </div>
      </header>

      {SERVICE_HERO_IMAGES[service.id] && (
        <div className="mt-10 aspect-[16/9] sm:aspect-[21/9] w-full rounded-sm overflow-hidden border border-[#DDD5C7] dark:border-[#2E2A25] bg-[#EFE9DE] dark:bg-[#25221E]">
          <SafeImage
            src={SERVICE_HERO_IMAGES[service.id].src}
            alt={SERVICE_HERO_IMAGES[service.id].alt[locale]}
            fallbackTitle={service.title[locale]}
            loading="eager"
            containerClassName="w-full h-full"
          />
        </div>
      )}

      {/* Section 01: WHY */}
      {deepDive && (
        <section className="py-14 sm:py-20 border-b border-[#DDD5C7] dark:border-[#2E2A25]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-5">
              <SectionHeading
                number="01"
                prefix={isFr ? 'Pourquoi ' : 'Why '}
                italicWord={isFr ? 'choisir ce service' : 'choose this service'}
                subtitle={deepDive.whyLead[locale]}
              />
              <p className="mt-4 text-[15px] leading-relaxed text-[#5A544B] dark:text-[#B3AB9C]">
                {deepDive.whyParagraph[locale]}
              </p>

              <div className="mt-7 pt-5 border-t border-[#DDD5C7]/80 dark:border-[#2E2A25]">
                <p className="text-[12px] font-semibold text-[#1B1917] dark:text-[#F3EFE6] mb-2">
                  {isFr ? 'Idéal pour' : 'Ideal for'}
                </p>
                <p className="text-[14px] leading-relaxed text-[#5A544B] dark:text-[#B3AB9C]">
                  {deepDive.idealFor[locale].join(' · ')}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 items-stretch">
              <div className="bg-[#FAF8F4] dark:bg-[#1C1A17] border border-[#DDD5C7] dark:border-[#2E2A25] rounded-sm p-6">
                <h3 className="text-[13px] font-semibold text-[#1B1917] dark:text-[#F3EFE6] mb-4">
                  {isFr ? 'Problèmes résolus' : 'Problems solved'}
                </h3>
                <ul className="space-y-3 text-[14px] leading-relaxed text-[#5A544B] dark:text-[#B3AB9C]">
                  {deepDive.problemsSolved[locale].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="mt-2 w-1.5 h-1.5 rounded-full bg-[#1B1917]/35 dark:bg-[#F3EFE6]/35 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#FAF8F4] dark:bg-[#1C1A17] border border-[#1F4A3E]/35 dark:border-[#7EB8A6]/35 rounded-sm p-6">
                <h3 className="text-[13px] font-semibold text-[#1F4A3E] dark:text-[#7EB8A6] mb-4">
                  {isFr ? 'Bénéfices concrets' : 'Concrete benefits'}
                </h3>
                <ul className="space-y-3 text-[14px] leading-relaxed text-[#1B1917] dark:text-[#F3EFE6]">
                  {deepDive.benefits[locale].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="w-4 h-4 mt-0.5 text-[#1F4A3E] dark:text-[#7EB8A6] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Section 02: HOW (interactive step-by-step web screens + included & prerequisites) */}
      <section className="py-14 sm:py-20 border-b border-[#DDD5C7] dark:border-[#2E2A25]">
        <SectionHeading
          number="02"
          prefix={isFr ? 'Comment se déroule la ' : 'How delivery '}
          italicWord={isFr ? 'réalisation' : 'works'}
          subtitle={
            isFr
              ? 'Parcourez chaque étape et prévisualisez les écrans livrés tout au long du projet.'
              : 'Walk through every milestone and preview the screens delivered across the project.'
          }
          className="mb-10"
        />

        {/* Interactive walkthrough card */}
        <div className="bg-[#FAF8F4] dark:bg-[#1C1A17] border border-[#DDD5C7] dark:border-[#2E2A25] rounded-sm overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6 border-b lg:border-b-0 lg:border-r border-[#DDD5C7] dark:border-[#2E2A25]">
              <div key={`${service.id}-copy-${stepIndex}`} className="page-enter space-y-5">
                <p className="font-mono text-[12px] tabular-nums text-[#1F4A3E] dark:text-[#7EB8A6]">
                  {t.services.stepLabel} {currentStep.number} / 0{service.steps.length}
                </p>
                <h3 className="font-serif text-[26px] leading-tight text-[#1B1917] dark:text-[#F3EFE6]">
                  {currentStep.title[locale]}
                </h3>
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

              <div className="flex items-center justify-between gap-3 pt-4 border-t border-[#DDD5C7]/80 dark:border-[#2E2A25]">
                <button
                  type="button"
                  onClick={() => setStepIndex((prev) => Math.max(0, prev - 1))}
                  disabled={stepIndex === 0}
                  aria-label={t.services.prevStep}
                  className="btn-press inline-flex items-center gap-1.5 min-h-[38px] px-3 text-[13px] font-medium text-[#1B1917] dark:text-[#F3EFE6] border border-[#DDD5C7] dark:border-[#2E2A25] rounded-sm hover:border-[#1B1917] dark:hover:border-[#F3EFE6] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{stepIndex > 0 ? service.steps[stepIndex - 1].number : '01'}</span>
                </button>

                <span className="font-mono text-[12px] tabular-nums text-[#5A544B] dark:text-[#B3AB9C]">
                  {stepIndex + 1} / {service.steps.length}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    setStepIndex((prev) => Math.min(service.steps.length - 1, prev + 1))
                  }
                  disabled={stepIndex === service.steps.length - 1}
                  aria-label={t.services.nextStep}
                  className="btn-press inline-flex items-center gap-1.5 min-h-[38px] px-3 text-[13px] font-medium text-[#1B1917] dark:text-[#F3EFE6] border border-[#DDD5C7] dark:border-[#2E2A25] rounded-sm hover:border-[#1B1917] dark:hover:border-[#F3EFE6] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <span>
                    {stepIndex < service.steps.length - 1
                      ? service.steps[stepIndex + 1].number
                      : service.steps[service.steps.length - 1].number}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 p-5 sm:p-8 bg-[#EFE9DE]/60 dark:bg-[#131210]/70 flex items-center justify-center">
              <div key={`${service.id}-screen-${stepIndex}`} className="page-enter w-full aspect-[16/10]">
                <ServiceStepScreen
                  step={currentStep}
                  serviceTitle={service.title[locale]}
                />
              </div>
            </div>
          </div>
        </div>

        {/* 4 thumbnails */}
        <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {service.steps.map((step, idx) => {
            const isSelected = idx === stepIndex;
            return (
              <button
                key={step.number}
                type="button"
                onClick={() => setStepIndex(idx)}
                aria-pressed={isSelected}
                className={`btn-press text-left rounded-sm p-2 border transition-[border-color,background-color,transform] duration-200 cursor-pointer ${
                  isSelected
                    ? 'border-[#1F4A3E] dark:border-[#7EB8A6] bg-[#FAF8F4] dark:bg-[#1C1A17]'
                    : 'border-[#DDD5C7] dark:border-[#2E2A25] bg-[#FAF8F4]/70 dark:bg-[#1C1A17]/60 hover:border-[#1B1917]/40 dark:hover:border-[#F3EFE6]/40'
                }`}
              >
                <div className="w-full aspect-[16/10] mb-2.5">
                  <ServiceStepScreen
                    step={step}
                    serviceTitle={service.title[locale]}
                    compact
                  />
                </div>
                <div className="px-1">
                  <p className="font-mono text-[11px] tabular-nums text-[#5A544B] dark:text-[#B3AB9C]">
                    {step.number} · {step.duration[locale]}
                  </p>
                  <p className="mt-0.5 text-[13px] font-medium text-[#1B1917] dark:text-[#F3EFE6] truncate">
                    {step.title[locale]}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Included + Prerequisites */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#FAF8F4] dark:bg-[#1C1A17] border border-[#DDD5C7] dark:border-[#2E2A25] rounded-sm p-6 sm:p-7">
            <h3 className="text-[13px] font-semibold text-[#1B1917] dark:text-[#F3EFE6] mb-4">
              {isFr ? 'Inclus dans la prestation' : 'Included in this service'}
            </h3>
            <ul className="space-y-2.5 text-[14.5px] text-[#1B1917] dark:text-[#F3EFE6]">
              {service.included[locale].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check
                    className="w-4 h-4 mt-0.5 text-[#1F4A3E] dark:text-[#7EB8A6] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {deepDive && (
            <div className="bg-[#FAF8F4] dark:bg-[#1C1A17] border border-[#DDD5C7] dark:border-[#2E2A25] rounded-sm p-6 sm:p-7">
              <h3 className="text-[13px] font-semibold text-[#1B1917] dark:text-[#F3EFE6] mb-4">
                {isFr ? 'Ce qu’il vous faut pour démarrer' : 'What you need to start'}
              </h3>
              <ul className="space-y-2.5 text-[14.5px] text-[#5A544B] dark:text-[#B3AB9C]">
                {deepDive.prerequisites[locale].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="mt-2 w-1.5 h-1.5 rounded-full bg-[#1F4A3E] dark:bg-[#7EB8A6] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* Section 03: COMPARISON */}
      {deepDive && (
        <section className="py-14 sm:py-20 border-b border-[#DDD5C7] dark:border-[#2E2A25]">
          <SectionHeading
            number="03"
            prefix={isFr ? 'Comparer ce ' : 'Comparing this '}
            italicWord={isFr ? 'choix' : 'option'}
            subtitle={
              isFr
                ? 'Une comparaison directe entre faire soi-même, passer par Codecontenu ou solliciter une agence classique.'
                : 'A direct comparison between doing it yourself, working with Codecontenu, or hiring a traditional agency.'
            }
            className="mb-10"
          />

          <div className="overflow-x-auto bg-[#FAF8F4] dark:bg-[#1C1A17] border border-[#DDD5C7] dark:border-[#2E2A25] rounded-sm">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#DDD5C7] dark:border-[#2E2A25]">
                  <th className="p-4 sm:p-5 text-[12.5px] font-semibold text-[#5A544B] dark:text-[#B3AB9C] w-[26%]">
                    {isFr ? 'Critère' : 'Criterion'}
                  </th>
                  <th className="p-4 sm:p-5 text-[13px] font-semibold text-[#5A544B] dark:text-[#B3AB9C] w-[24%]">
                    {deepDive.comparisonColumns.diy[locale]}
                  </th>
                  <th className="p-4 sm:p-5 text-[13.5px] font-semibold text-[#1F4A3E] dark:text-[#7EB8A6] bg-[#1F4A3E]/6 dark:bg-[#7EB8A6]/10 border-x border-[#1F4A3E]/20 dark:border-[#7EB8A6]/25 w-[26%]">
                    {deepDive.comparisonColumns.codecontenu[locale]}
                  </th>
                  <th className="p-4 sm:p-5 text-[13px] font-semibold text-[#5A544B] dark:text-[#B3AB9C] w-[24%]">
                    {deepDive.comparisonColumns.agency[locale]}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DDD5C7]/75 dark:divide-[#2E2A25] text-[14px]">
                {deepDive.comparisonRows.map((row) => (
                  <tr key={row.criterion.fr}>
                    <th
                      scope="row"
                      className="p-4 sm:p-5 font-medium text-[#1B1917] dark:text-[#F3EFE6]"
                    >
                      {row.criterion[locale]}
                    </th>
                    <td className="p-4 sm:p-5 text-[#5A544B] dark:text-[#B3AB9C]">
                      {row.diy[locale]}
                    </td>
                    <td className="p-4 sm:p-5 font-medium text-[#1B1917] dark:text-[#F3EFE6] bg-[#1F4A3E]/5 dark:bg-[#7EB8A6]/8 border-x border-[#1F4A3E]/20 dark:border-[#7EB8A6]/25 tabular-nums">
                      {row.codecontenu[locale]}
                    </td>
                    <td className="p-4 sm:p-5 text-[#5A544B] dark:text-[#B3AB9C] tabular-nums">
                      {row.agency[locale]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Compare with other complementary services */}
          {relatedServices.length > 0 && (
            <div className="mt-12">
              <p className="text-[13px] font-semibold text-[#1B1917] dark:text-[#F3EFE6] mb-4">
                {isFr ? 'Comparer avec d’autres services proches' : 'Compare with related services'}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {relatedServices.map((rel) => {
                  const relEur = new Intl.NumberFormat(isFr ? 'fr-FR' : 'en-US').format(
                    rel.priceEur
                  );
                  const relSuffix = rel.priceSuffix ? ` ${rel.priceSuffix[locale]}` : '';
                  return (
                    <article
                      key={rel.id}
                      onClick={() => onNavigateService(rel.id)}
                      className="group/rel editorial-lift flex flex-col bg-[#FAF8F4] dark:bg-[#1C1A17] border border-[#DDD5C7] dark:border-[#2E2A25] hover:border-[#1F4A3E] dark:hover:border-[#7EB8A6] rounded-sm p-5 cursor-pointer"
                    >
                      <div className="flex items-center justify-between text-[11.5px] text-[#5A544B] dark:text-[#B3AB9C] mb-2">
                        <span className="font-mono tabular-nums">{rel.number}</span>
                        <span>{rel.timeline[locale]}</span>
                      </div>
                      <h3 className="font-serif text-[20px] leading-snug text-[#1B1917] dark:text-[#F3EFE6] mb-1.5">
                        {rel.title[locale]}
                      </h3>
                      <p className="text-[13.5px] text-[#5A544B] dark:text-[#B3AB9C] flex-1 mb-4 tabular-nums">
                        {t.services.startingFrom} {relEur} €{relSuffix}
                      </p>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onNavigateService(rel.id);
                        }}
                        className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#1F4A3E] dark:text-[#7EB8A6] editorial-underline self-start cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t.services.viewBtn}</span>
                      </button>
                    </article>
                  );
                })}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Section 04: Bottom conversion band */}
      <section className="pt-14 sm:pt-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <SectionHeading
          number="04"
          prefix={isFr ? 'Prêt à lancer ' : 'Ready to start '}
          italicWord={service.title[locale].toLowerCase()}
          subtitle={
            isFr
              ? 'Décrivez votre besoin pour recevoir un devis écrit détaillé sous 48 heures ouvrées.'
              : 'Share your project details to receive a clear written quote within 48 business hours.'
          }
        />

        <div className="flex flex-wrap items-center gap-3 self-start md:self-end shrink-0">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group/wa btn-press inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 text-[14px] font-medium text-[#1B1917] dark:text-[#F3EFE6] border border-[#1B1917]/25 dark:border-[#F3EFE6]/25 hover:border-[#1F4A3E] dark:hover:border-[#7EB8A6] rounded-sm transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 transition-transform duration-200 group-hover/wa:scale-110" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => onNavigate('/services', { briefServiceId: service.id })}
            className="group/brief btn-press inline-flex items-center justify-center gap-2 min-h-[46px] px-7 py-2.5 text-[14px] font-medium text-[#F6F2EA] dark:text-[#131210] bg-[#1F4A3E] dark:bg-[#7EB8A6] hover:bg-[#17382F] dark:hover:bg-[#91C8B7] rounded-sm transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>{t.services.sendBriefBtn}</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/brief:translate-x-0.5" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
