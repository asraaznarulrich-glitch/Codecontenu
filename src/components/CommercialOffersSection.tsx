import { ArrowRight, Check, Eye, MessageCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { COMMERCIAL_OFFERS } from '../data/commercial';
import { buildWhatsAppUrl } from '../data/socials';
import { SafeImage } from './SafeImage';
import { SectionHeading } from './SectionHeading';

const OFFER_TO_SERVICE_ID: Record<string, string> = {
  'portfolio-professionnel': 'site-vitrine',
  'site-vitrine-offre': 'site-vitrine',
  'landing-page-offre': 'page-de-vente',
};

interface CommercialOffersSectionProps {
  number?: string;
  showSeeAllLink?: boolean;
  onSeeAll?: () => void;
  onViewService?: (serviceId: string) => void;
}

export function CommercialOffersSection({
  number = '03',
  showSeeAllLink = false,
  onSeeAll,
  onViewService,
}: CommercialOffersSectionProps) {
  const { locale, t } = useLanguage();
  const isFr = locale === 'fr';

  return (
    <section
      id="offres"
      className="scroll-mt-24 max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-24"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-12">
        <SectionHeading
          number={number}
          prefix={isFr ? 'Services et ' : 'Services & '}
          italicWord={isFr ? 'tarifs' : 'pricing'}
          subtitle={
            isFr
              ? 'Trois offres claires pour lancer rapidement votre présence web. Cliquez sur « Commander ce service » pour démarrer directement sur WhatsApp.'
              : 'Three clear packages to launch your web presence quickly. Select “Order this service” to start a pre-filled conversation on WhatsApp.'
          }
        />

        {showSeeAllLink && onSeeAll && (
          <button
            type="button"
            onClick={onSeeAll}
            className="group/all inline-flex items-center gap-1.5 text-[14px] font-medium text-[#1F4A3E] dark:text-[#7EB8A6] editorial-underline shrink-0 cursor-pointer self-start sm:self-end whitespace-nowrap"
          >
            <span>{t.home.sections.viewAllServices}</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/all:translate-x-0.5" aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {COMMERCIAL_OFFERS.map((offer) => {
          const waUrl = buildWhatsAppUrl(offer.whatsappMessage[locale]);
          return (
            <article
              key={offer.id}
              className={`group editorial-lift flex flex-col h-full rounded-sm overflow-hidden border ${
                offer.recommended
                  ? 'bg-[#FAF8F4] dark:bg-[#1C1A17] border-[#1F4A3E] dark:border-[#7EB8A6]'
                  : 'bg-[#FAF8F4] dark:bg-[#1C1A17] border-[#DDD5C7] dark:border-[#2E2A25] hover:border-[#1B1917]/35 dark:hover:border-[#F3EFE6]/30'
              }`}
            >
              <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#DDD5C7] dark:border-[#2E2A25] bg-[#EFE9DE] dark:bg-[#25221E]">
                <SafeImage
                  src={offer.image}
                  alt={offer.imageAlt[locale]}
                  fallbackTitle={offer.title[locale]}
                  containerClassName="w-full h-full"
                  className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-col flex-1 p-6 sm:p-7">
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="font-mono text-[12px] tabular-nums text-[#5A544B] dark:text-[#B3AB9C]">
                  {offer.number}
                  {offer.recommended && offer.recommendedLabel && (
                    <>
                      <span aria-hidden="true" className="mx-2">·</span>
                      <span className="font-sans font-medium text-[#1F4A3E] dark:text-[#7EB8A6]">
                        {offer.recommendedLabel[locale]}
                      </span>
                    </>
                  )}
                </span>
                <span className="text-[12px] text-[#5A544B] dark:text-[#B3AB9C] whitespace-nowrap">
                  {offer.timeline[locale]}
                </span>
              </div>

              <h3 className="font-serif text-[26px] leading-tight text-[#1B1917] dark:text-[#F3EFE6]">
                {offer.title[locale]}
              </h3>

              <div className="mt-4 pb-5 border-b border-[#DDD5C7]/80 dark:border-[#2E2A25]">
                <p className="text-[12px] text-[#5A544B] dark:text-[#B3AB9C] mb-1">
                  {isFr ? 'À partir de' : 'Starting from'}
                </p>
                <p className="font-serif text-[32px] leading-none tabular-nums text-[#1F4A3E] dark:text-[#7EB8A6]">
                  {offer.priceLabel[locale]}
                </p>
              </div>

              <ul className="mt-5 mb-7 space-y-2.5 flex-1 text-[14px] text-[#1B1917] dark:text-[#F3EFE6]">
                {offer.features[locale].map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 mt-0.5 text-[#1F4A3E] dark:text-[#7EB8A6] shrink-0"
                      aria-hidden="true"
                    />
                    <span className="leading-snug">{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-4 border-t border-[#DDD5C7]/80 dark:border-[#2E2A25] flex flex-col gap-2.5">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group/order btn-press w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-[14px] font-medium rounded-sm transition-colors whitespace-nowrap ${
                    offer.recommended
                      ? 'bg-[#1F4A3E] dark:bg-[#7EB8A6] text-[#F6F2EA] dark:text-[#131210] hover:bg-[#17382F] dark:hover:bg-[#91C8B7]'
                      : 'border border-[#1B1917]/30 dark:border-[#F3EFE6]/30 text-[#1B1917] dark:text-[#F3EFE6] hover:bg-[#1F4A3E] hover:border-[#1F4A3E] hover:text-[#F6F2EA] dark:hover:bg-[#7EB8A6] dark:hover:border-[#7EB8A6] dark:hover:text-[#131210]'
                  }`}
                >
                  <MessageCircle className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover/order:scale-110" aria-hidden="true" />
                  <span>{isFr ? 'Commander ce service' : 'Order this service'}</span>
                </a>

                {(() => {
                  const targetServiceId = OFFER_TO_SERVICE_ID[offer.id] ?? 'site-vitrine';
                  return (
                    <a
                      href={`/services/${targetServiceId}`}
                      onClick={(e) => {
                        if (
                          onViewService &&
                          !e.metaKey &&
                          !e.ctrlKey &&
                          !e.shiftKey &&
                          e.button === 0
                        ) {
                          e.preventDefault();
                          onViewService(targetServiceId);
                        }
                      }}
                      className="group/view btn-press w-full inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 py-2 text-[13px] font-medium text-[#5A544B] dark:text-[#B3AB9C] hover:text-[#1F4A3E] dark:hover:text-[#7EB8A6] transition-colors whitespace-nowrap"
                    >
                      <Eye className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover/view:scale-110" aria-hidden="true" />
                      <span>{t.services.viewBtn}</span>
                    </a>
                  );
                })()}
              </div>
              </div>
            </article>
          );
        })}
      </div>

      <p className="mt-6 text-[13px] text-[#5A544B] dark:text-[#B3AB9C]">
        {isFr
          ? 'Les prix sont indicatifs et peuvent évoluer selon la complexité du projet. Chaque demande reçoit un devis écrit avant démarrage.'
          : 'Prices are indicative starting rates and may adjust based on project complexity. Every request receives a written quote before work begins.'}
      </p>
    </section>
  );
}
