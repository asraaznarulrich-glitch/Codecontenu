import { useState } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { BookCard } from '../components/BookCard';
import { CollaborationTermsSection } from '../components/CollaborationTermsSection';
import { CommercialFaqSection } from '../components/CommercialFaqSection';
import { CommercialOffersSection } from '../components/CommercialOffersSection';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectDetailModal } from '../components/ProjectDetailModal';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';
import { SectionHeading } from '../components/SectionHeading';
import { ValuePropositionSection } from '../components/ValuePropositionSection';
import { WorkMethodSection } from '../components/WorkMethodSection';
import { useLanguage } from '../contexts/LanguageContext';
import { BOOKS } from '../data/books';
import { PROJECTS } from '../data/projects';
import { buildWhatsAppUrl } from '../data/socials';
import type { ProjectItem, RoutePath } from '../types';

interface HomePageProps {
  onNavigate: (
    route: RoutePath,
    options?: { briefServiceId?: string; viewServiceId?: string }
  ) => void;
}

const HERO_IMAGE = '/src/assets/images/hero_editorial_desk_1797616256424.jpg';

export function HomePage({ onNavigate }: HomePageProps) {
  const { locale, t } = useLanguage();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const generalWaUrl = buildWhatsAppUrl(
    locale === 'fr'
      ? 'Bonjour Codecontenu, je souhaite échanger sur un projet web.'
      : 'Hello Codecontenu, I would like to discuss a web project.'
  );

  return (
    <div>
      {/* Editorial split Hero */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-12 sm:pt-16 lg:pt-20 pb-10 sm:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <h1 className="font-serif font-normal text-[clamp(3.1rem,6.4vw,5.25rem)] leading-[1.02] tracking-[-0.025em] text-[#1B1917] dark:text-[#F3EFE6]">
              Code<em className="italic font-normal text-[#1F4A3E] dark:text-[#7EB8A6]">contenu</em>
            </h1>

            <p className="mt-6 text-[16px] sm:text-[17.5px] leading-[1.65] text-[#5A544B] dark:text-[#B3AB9C] max-w-[54ch]">
              {t.home.lead}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('/portfolio')}
                className="group/cta btn-press inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 text-[14px] font-medium text-[#F6F2EA] dark:text-[#131210] bg-[#1F4A3E] dark:bg-[#7EB8A6] hover:bg-[#17382F] dark:hover:bg-[#91C8B7] rounded-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{t.home.ctaPortfolio}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/cta:translate-x-0.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('/services')}
                className="btn-press inline-flex items-center justify-center min-h-[46px] px-6 py-2.5 text-[14px] font-medium text-[#1B1917] dark:text-[#F3EFE6] border border-[#1B1917]/25 dark:border-[#F3EFE6]/25 hover:border-[#1B1917] dark:hover:border-[#F3EFE6] rounded-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                {t.home.ctaServices}
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="group h-full min-h-[280px] sm:min-h-[360px] aspect-[4/3] lg:aspect-auto rounded-sm overflow-hidden border border-[#DDD5C7] dark:border-[#2E2A25]">
              <SafeImage
                src={HERO_IMAGE}
                alt={t.home.heroImageAlt}
                fallbackTitle="Codecontenu"
                loading="eager"
                containerClassName="w-full h-full"
                className="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>

        {/* Full-width editorial info & key figures strip */}
        <div className="mt-12 sm:mt-16 pt-8 pb-8 border-y border-[#DDD5C7] dark:border-[#2E2A25] grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <dl className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <dt className="text-[12px] text-[#5A544B] dark:text-[#B3AB9C] mb-1.5">
                {t.home.infoLabels.role}
              </dt>
              <dd className="text-[14.5px] font-medium text-[#1B1917] dark:text-[#F3EFE6] leading-snug">
                {t.home.infoLabels.roleValue}
              </dd>
            </div>
            <div>
              <dt className="text-[12px] text-[#5A544B] dark:text-[#B3AB9C] mb-1.5">
                {t.home.infoLabels.specialties}
              </dt>
              <dd className="text-[14.5px] font-medium text-[#1B1917] dark:text-[#F3EFE6] leading-snug">
                {t.home.infoLabels.specialtiesValue}
              </dd>
            </div>
          </dl>

          <dl className="md:col-span-5 grid grid-cols-3 gap-4 md:border-l md:border-[#DDD5C7] md:dark:border-[#2E2A25] md:pl-8">
            <div>
              <dd className="font-serif text-[32px] sm:text-[36px] leading-none tabular-nums text-[#1B1917] dark:text-[#F3EFE6]">
                {t.home.metrics.projectsCount}
              </dd>
              <dt className="mt-1.5 text-[12px] text-[#5A544B] dark:text-[#B3AB9C]">
                {t.home.metrics.projectsLabel}
              </dt>
            </div>
            <div>
              <dd className="font-serif text-[32px] sm:text-[36px] leading-none tabular-nums text-[#1B1917] dark:text-[#F3EFE6]">
                {t.home.metrics.guidesCount}
              </dd>
              <dt className="mt-1.5 text-[12px] text-[#5A544B] dark:text-[#B3AB9C]">
                {t.home.metrics.guidesLabel}
              </dt>
            </div>
            <div>
              <dd className="font-serif text-[32px] sm:text-[36px] leading-none tabular-nums text-[#1B1917] dark:text-[#F3EFE6]">
                {t.home.metrics.channelsCount}
              </dd>
              <dt className="mt-1.5 text-[12px] text-[#5A544B] dark:text-[#B3AB9C]">
                {t.home.metrics.channelsLabel}
              </dt>
            </div>
          </dl>
        </div>
      </section>

      {/* Problem -> Solution -> Benefit (focused editorial strip) */}
      <Reveal>
        <ValuePropositionSection />
      </Reveal>

      {/* Section 01: Portfolio preview */}
      <Reveal>
        <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-12">
            <SectionHeading
              number={t.home.sections.portfolioNumber}
              prefix={t.home.sections.portfolioPrefix}
              italicWord={t.home.sections.portfolioItalic}
              subtitle={t.home.sections.portfolioSubtitle}
            />
            <button
              type="button"
              onClick={() => onNavigate('/portfolio')}
              className="group/link inline-flex items-center gap-1.5 text-[14px] font-medium text-[#1F4A3E] dark:text-[#7EB8A6] editorial-underline shrink-0 cursor-pointer self-start sm:self-end"
            >
              <span>{t.home.sections.viewAllProjects}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/link:translate-x-0.5" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {PROJECTS.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={setSelectedProject}
                compact
              />
            ))}
          </div>
        </section>
      </Reveal>

      {/* Section 02: Books preview */}
      <Reveal>
        <section className="border-t border-[#DDD5C7] dark:border-[#2E2A25] bg-[#EFE9DE]/45 dark:bg-[#1C1A17]/50">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-12">
              <SectionHeading
                number={t.home.sections.booksNumber}
                prefix={t.home.sections.booksPrefix}
                italicWord={t.home.sections.booksItalic}
                subtitle={t.home.sections.booksSubtitle}
              />
              <button
                type="button"
                onClick={() => onNavigate('/livres')}
                className="group/link inline-flex items-center gap-1.5 text-[14px] font-medium text-[#1F4A3E] dark:text-[#7EB8A6] editorial-underline shrink-0 cursor-pointer self-start sm:self-end"
              >
                <span>{t.home.sections.viewAllBooks}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/link:translate-x-0.5" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
              {BOOKS.map((book) => (
                <BookCard key={book.id} book={book} previewOnly />
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Section 03: Three commercial offers with WhatsApp pre-filled links */}
      <Reveal>
        <CommercialOffersSection
          number="03"
          showSeeAllLink
          onSeeAll={() => onNavigate('/services')}
          onViewService={(serviceId) => onNavigate('/services', { viewServiceId: serviceId })}
        />
      </Reveal>

      {/* Section 04: How we work — 4 steps */}
      <Reveal>
        <WorkMethodSection number="04" />
      </Reveal>

      {/* Section 05: Collaboration terms */}
      <Reveal>
        <CollaborationTermsSection number="05" />
      </Reveal>

      {/* Section 06: Commercial FAQ */}
      <Reveal>
        <CommercialFaqSection number="06" />
      </Reveal>

      {/* Section 07: Quiet editorial contact + WhatsApp band */}
      <Reveal>
        <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-16 sm:pt-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <SectionHeading
              number="07"
              prefix={t.home.sections.contactPrefix}
              italicWord={t.home.sections.contactItalic}
              subtitle={t.home.sections.contactBody}
            />
            <div className="flex flex-wrap items-center gap-3 self-start md:self-end shrink-0">
              <a
                href={generalWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/wa btn-press inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 text-[14px] font-medium text-[#1B1917] dark:text-[#F3EFE6] border border-[#1B1917]/25 dark:border-[#F3EFE6]/25 hover:border-[#1F4A3E] dark:hover:border-[#7EB8A6] hover:text-[#1F4A3E] dark:hover:text-[#7EB8A6] rounded-sm transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 transition-transform duration-200 group-hover/wa:scale-110" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="group/cta btn-press inline-flex items-center justify-center gap-2 min-h-[46px] px-7 py-2.5 text-[14px] font-medium text-[#F6F2EA] dark:text-[#131210] bg-[#1F4A3E] dark:bg-[#7EB8A6] hover:bg-[#17382F] dark:hover:bg-[#91C8B7] rounded-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{t.home.sections.contactCta}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/cta:translate-x-0.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>
      </Reveal>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
