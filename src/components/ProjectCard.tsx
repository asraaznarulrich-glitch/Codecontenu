import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import type { ProjectItem } from '../types';
import { SafeImage } from './SafeImage';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
  compact?: boolean;
}

export function ProjectCard({ project, onSelect, compact = false }: ProjectCardProps) {
  const { locale, t } = useLanguage();

  return (
    <article className="group editorial-lift flex flex-col bg-[#FAF8F4] dark:bg-[#1C1A17] border border-[#DDD5C7] dark:border-[#2E2A25] rounded-sm overflow-hidden hover:border-[#1B1917]/35 dark:hover:border-[#F3EFE6]/30">
      <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#DDD5C7] dark:border-[#2E2A25]">
        <SafeImage
          src={project.image}
          alt={project.imageAlt[locale]}
          fallbackTitle={project.name}
          containerClassName="w-full h-full"
          className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-col flex-1 p-6">
        <div className="flex items-center gap-2 text-[12px] text-[#5A544B] dark:text-[#B3AB9C] mb-3">
          <span className="font-mono tabular-nums">{project.number}</span>
          <span aria-hidden="true">·</span>
          <span>{project.category[locale]}</span>
          {!compact && (
            <>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{project.year}</span>
            </>
          )}
        </div>

        <h3 className="font-serif text-[24px] leading-tight text-[#1B1917] dark:text-[#F3EFE6] mb-2.5">
          {project.name}
        </h3>

        <p className="text-[14.5px] leading-relaxed text-[#5A544B] dark:text-[#B3AB9C] mb-5 flex-1">
          {project.summary[locale]}
        </p>

        {!compact && (
          <p className="text-[12.5px] text-[#5A544B] dark:text-[#B3AB9C] mb-6 leading-relaxed">
            {project.technologies.join(' · ')}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#DDD5C7]/80 dark:border-[#2E2A25]">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="btn-press min-h-[40px] px-4 py-2 text-[13px] font-medium text-[#1B1917] dark:text-[#F3EFE6] border border-[#1B1917]/25 dark:border-[#F3EFE6]/25 hover:border-[#1B1917] dark:hover:border-[#F3EFE6] rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {t.portfolio.detailsBtn}
          </button>

          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group/visit btn-press inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 text-[13px] font-medium text-[#F6F2EA] dark:text-[#131210] bg-[#1F4A3E] dark:bg-[#7EB8A6] hover:bg-[#17382F] dark:hover:bg-[#91C8B7] rounded-sm transition-colors whitespace-nowrap shrink-0"
          >
            <span>{t.portfolio.visitBtn}</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/visit:translate-x-0.5 group-hover/visit:-translate-y-0.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
