import { useState } from 'react';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectDetailModal } from '../components/ProjectDetailModal';
import { SectionHeading } from '../components/SectionHeading';
import { useLanguage } from '../contexts/LanguageContext';
import { PROJECTS } from '../data/projects';
import type { ProjectItem } from '../types';

type FilterKey = 'all' | ProjectItem['categoryKey'];

export function PortfolioPage() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<FilterKey>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.categoryKey === filter);

  const filterButtons: { key: FilterKey; label: string }[] = [
    { key: 'all', label: t.portfolio.filters.all },
    { key: 'saas', label: t.portfolio.filters.saas },
    { key: 'studio', label: t.portfolio.filters.studio },
    { key: 'architecture', label: t.portfolio.filters.architecture },
    { key: 'consulting', label: t.portfolio.filters.consulting },
  ];

  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-12 sm:pt-16 lg:pt-20 pb-8">
      <div className="pb-10 border-b border-[#DDD5C7] dark:border-[#2E2A25]">
        <p className="text-[13px] text-[#5A544B] dark:text-[#B3AB9C] mb-4">
          {t.portfolio.eyebrow}
        </p>
        <SectionHeading
          as="h1"
          prefix={t.portfolio.titlePrefix}
          italicWord={t.portfolio.titleItalic}
          subtitle={t.portfolio.intro}
        />

        {/* Interactive category filter bar */}
        <div
          role="group"
          aria-label="Filtrer les projets par catégorie"
          className="mt-8 inline-flex flex-wrap items-center gap-1.5 p-1 bg-[#EFE9DE] dark:bg-[#1C1A17] border border-[#DDD5C7] dark:border-[#2E2A25] rounded-sm"
        >
          {filterButtons.map((btn) => {
            const active = filter === btn.key;
            return (
              <button
                key={btn.key}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(btn.key)}
                className={`btn-press min-h-[38px] px-3.5 py-1.5 text-[13px] font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#FAF8F4] dark:bg-[#2E2A25] text-[#1B1917] dark:text-[#F3EFE6]'
                    : 'text-[#5A544B] dark:text-[#B3AB9C] hover:text-[#1B1917] dark:hover:text-[#F3EFE6]'
                }`}
              >
                {btn.label}
              </button>
            );
          })}
        </div>
      </div>

      {visibleProjects.length === 0 ? (
        <p className="py-16 text-[15px] text-[#5A544B] dark:text-[#B3AB9C]">
          {t.portfolio.emptyFilter}
        </p>
      ) : (
        <div
          key={filter}
          className="page-enter mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8"
        >
          {visibleProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      )}

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
