import { ArrowRight, Eye } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import type { ServiceItem } from '../types';

interface ServiceCardProps {
  service: ServiceItem;
  onSelectBrief?: (serviceId: string) => void;
  onViewService?: (serviceId: string) => void;
  isActive?: boolean;
  compact?: boolean;
}

const SERVICE_VISUALS: Record<string, { src: string; alt: { fr: string; en: string } }> = {
  'site-vitrine': {
    src: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85',
    alt: {
      fr: 'Espace de travail professionnel avec ordinateur et environnement de développement web',
      en: 'Professional workspace with a computer and web development environment',
    },
  },
  'plateforme-web': {
    src: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=85',
    alt: {
      fr: 'Équipe numérique collaborant autour d’un projet sur ordinateur',
      en: 'Digital team collaborating on a project around a computer',
    },
  },
  'integration-ia': {
    src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=85',
    alt: {
      fr: 'Composants électroniques et circuits d’une infrastructure informatique',
      en: 'Electronic components and circuitry in a computing infrastructure',
    },
  },
  'maintenance-web': {
    src: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=85',
    alt: {
      fr: 'Infrastructure informatique et serveurs dans un centre de données',
      en: 'IT infrastructure and servers in a data center',
    },
  },
  'page-de-vente': {
    src: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=85',
    alt: {
      fr: 'Paiement numérique sur un terminal dans un commerce',
      en: 'Digital payment on a terminal in a retail setting',
    },
  },
  'livre-numerique': {
    src: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=85',
    alt: {
      fr: 'Bureau d’écriture avec carnet, documents et ordinateur portable',
      en: 'Writing desk with notebook, documents and laptop',
    },
  },
  'video-reseaux': {
    src: 'https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?auto=format&fit=crop&w=1200&q=85',
    alt: {
      fr: 'Équipement professionnel de tournage et de création vidéo',
      en: 'Professional filming and video creation equipment',
    },
  },
  'coaching-vibe-coding': {
    src: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85',
    alt: {
      fr: 'Session de travail et de formation collaborative autour d’un ordinateur',
      en: 'Collaborative learning and coaching session around a computer',
    },
  },
};

export function ServiceCard({
  service,
  onSelectBrief,
  onViewService,
  isActive = false,
  compact = false,
}: ServiceCardProps) {
  const { locale, t } = useLanguage();
  const visual = SERVICE_VISUALS[service.id];

  const formattedEur = new Intl.NumberFormat(locale === 'fr' ? 'fr-FR' : 'en-US').format(
    service.priceEur
  );
  const suffix = service.priceSuffix ? ` ${service.priceSuffix[locale]}` : '';

  const handleCardClick = () => {
    if (onViewService) onViewService(service.id);
  };

  return (
    <article
      onClick={handleCardClick}
      className={`group editorial-lift flex flex-col h-full bg-[#FAF8F4] dark:bg-[#1C1A17] border rounded-sm overflow-hidden ${
        onViewService ? 'cursor-pointer' : ''
      } ${
        isActive
          ? 'border-[#1F4A3E] dark:border-[#7EB8A6] ring-1 ring-[#1F4A3E]/30 dark:ring-[#7EB8A6]/30'
          : 'border-[#DDD5C7] dark:border-[#2E2A25] hover:border-[#1B1917]/40 dark:hover:border-[#F3EFE6]/35'
      }`}
    >
      {visual && (
        <div className="relative aspect-[16/8.5] overflow-hidden bg-[#E8E1D5] dark:bg-[#29251F]">
          <img
            src={visual.src}
            alt={visual.alt[locale]}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
        </div>
      )}

      <div className="flex flex-col flex-1 p-6 sm:p-7">
        <div className="flex items-center justify-between gap-4 mb-4">
          <span
            className={`font-mono text-[12px] tabular-nums ${
              isActive
                ? 'text-[#1F4A3E] dark:text-[#7EB8A6]'
                : 'text-[#5A544B] dark:text-[#B3AB9C]'
            }`}
          >
            {service.number}
          </span>
          <span className="text-[12px] text-[#5A544B] dark:text-[#B3AB9C]">
            {service.timeline[locale]}
          </span>
        </div>

        <h3 className="font-serif text-[22px] sm:text-[24px] leading-snug text-[#1B1917] dark:text-[#F3EFE6] mb-2.5 group-hover:text-[#1F4A3E] dark:group-hover:text-[#7EB8A6] transition-colors">
          {service.title[locale]}
        </h3>

        <p className="text-[14.5px] leading-relaxed text-[#5A544B] dark:text-[#B3AB9C] mb-5">
          {service.summary[locale]}
        </p>

        {!compact && (
          <div className="mb-6 flex-1">
            <p className="text-[12px] font-semibold text-[#1B1917] dark:text-[#F3EFE6] mb-2.5">
              {t.services.includedTitle}
            </p>
            <ul className="space-y-1.5 text-[13.5px] text-[#5A544B] dark:text-[#B3AB9C]">
              {service.included[locale].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-2 w-1 h-1 rounded-full bg-[#1F4A3E] dark:bg-[#7EB8A6] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-auto pt-5 border-t border-[#DDD5C7]/80 dark:border-[#2E2A25] flex flex-col gap-4">
          <div className="flex items-baseline justify-between gap-3">
            <div>
              <p className="text-[12px] text-[#5A544B] dark:text-[#B3AB9C]">
                {t.services.startingFrom}
              </p>
              <p className="font-serif text-[24px] leading-tight text-[#1B1917] dark:text-[#F3EFE6] tabular-nums">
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

          <div className="grid grid-cols-2 gap-3">
            {onSelectBrief && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectBrief(service.id);
                }}
                className="group/brief btn-press inline-flex items-center justify-center gap-1.5 min-h-[42px] px-3 py-2 text-[13px] font-medium text-[#F6F2EA] dark:text-[#131210] bg-[#1F4A3E] dark:bg-[#7EB8A6] hover:bg-[#17382F] dark:hover:bg-[#91C8B7] rounded-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <span className="truncate">{t.services.sendBriefBtn}</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover/brief:translate-x-0.5" aria-hidden="true" />
              </button>
            )}

            {onViewService && (
              <a
                href={`/services/${service.id}`}
                onClick={(e) => {
                  e.stopPropagation();
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
                    e.preventDefault();
                    onViewService(service.id);
                  }
                }}
                className={`group/view btn-press inline-flex items-center justify-center gap-1.5 min-h-[42px] px-3 py-2 text-[13px] font-medium rounded-sm border transition-colors whitespace-nowrap ${
                  isActive
                    ? 'border-[#1F4A3E] dark:border-[#7EB8A6] text-[#1F4A3E] dark:text-[#7EB8A6] bg-[#1F4A3E]/8 dark:bg-[#7EB8A6]/12'
                    : 'border-[#1B1917]/25 dark:border-[#F3EFE6]/25 text-[#1B1917] dark:text-[#F3EFE6] hover:border-[#1B1917] dark:hover:border-[#F3EFE6]'
                }`}
              >
                <Eye className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover/view:scale-110" aria-hidden="true" />
                <span>{t.services.viewBtn}</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
