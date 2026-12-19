import { useEffect, useRef } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import type { ProjectItem } from '../types';
import { SafeImage } from './SafeImage';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const { locale, t } = useLanguage();
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="drawer-enter fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#131210]/70 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="modal-enter relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#F6F2EA] dark:bg-[#1C1A17] border border-[#DDD5C7] dark:border-[#2E2A25] rounded-sm"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-[#F6F2EA]/95 dark:bg-[#1C1A17]/95 backdrop-blur-sm border-b border-[#DDD5C7] dark:border-[#2E2A25]">
          <div className="flex items-center gap-2 text-[12px] text-[#5A544B] dark:text-[#B3AB9C]">
            <span className="font-mono tabular-nums">{project.number}</span>
            <span aria-hidden="true">·</span>
            <span>{project.category[locale]}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{project.year}</span>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={t.portfolio.modal.close}
            className="btn-press min-h-[40px] min-w-[40px] inline-flex items-center justify-center text-[#1B1917] dark:text-[#F3EFE6] hover:bg-[#EFE9DE] dark:hover:bg-[#25221E] rounded-sm transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="aspect-[16/9] w-full border-b border-[#DDD5C7] dark:border-[#2E2A25]">
          <SafeImage
            src={project.image}
            alt={project.imageAlt[locale]}
            fallbackTitle={project.name}
            containerClassName="w-full h-full"
          />
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <h2
              id="project-modal-title"
              className="font-serif text-[clamp(1.85rem,3vw,2.5rem)] leading-tight text-[#1B1917] dark:text-[#F3EFE6]"
            >
              {project.name}
            </h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-[#5A544B] dark:text-[#B3AB9C]">
              {project.summary[locale]}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t border-[#DDD5C7] dark:border-[#2E2A25]">
            <div>
              <h3 className="text-[13px] font-semibold text-[#1B1917] dark:text-[#F3EFE6] mb-2">
                {t.portfolio.modal.overview}
              </h3>
              <p className="text-[14px] leading-relaxed text-[#5A544B] dark:text-[#B3AB9C]">
                {project.details.overview[locale]}
              </p>
            </div>
            <div>
              <h3 className="text-[13px] font-semibold text-[#1B1917] dark:text-[#F3EFE6] mb-2">
                {t.portfolio.modal.approach}
              </h3>
              <p className="text-[14px] leading-relaxed text-[#5A544B] dark:text-[#B3AB9C]">
                {project.details.approach[locale]}
              </p>
            </div>
          </div>

          <div className="pt-5 border-t border-[#DDD5C7] dark:border-[#2E2A25]">
            <h3 className="text-[13px] font-semibold text-[#1B1917] dark:text-[#F3EFE6] mb-3">
              {t.portfolio.modal.highlights}
            </h3>
            <ul className="space-y-2 text-[14px] text-[#5A544B] dark:text-[#B3AB9C]">
              {project.details.highlights[locale].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-2 w-1 h-1 rounded-full bg-[#1F4A3E] dark:bg-[#7EB8A6] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-5 border-t border-[#DDD5C7] dark:border-[#2E2A25]">
            <div>
              <h3 className="text-[12px] text-[#5A544B] dark:text-[#B3AB9C] mb-1">
                {t.portfolio.modal.stack}
              </h3>
              <p className="text-[13.5px] font-medium text-[#1B1917] dark:text-[#F3EFE6]">
                {project.technologies.join(' · ')}
              </p>
            </div>

            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group/live btn-press inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 text-[14px] font-medium text-[#F6F2EA] dark:text-[#131210] bg-[#1F4A3E] dark:bg-[#7EB8A6] hover:bg-[#17382F] dark:hover:bg-[#91C8B7] rounded-sm transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t.portfolio.modal.visitLive}</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover/live:translate-x-0.5 group-hover/live:-translate-y-0.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
