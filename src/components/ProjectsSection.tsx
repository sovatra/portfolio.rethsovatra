import { useState } from 'react';
import { ArrowRight, Layers, Search } from 'lucide-react';
import {
  PROJECTS,
  type PortfolioPage,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import type { PortfolioCopy } from '../data/translations';
import { filterProjects } from '../utils/portfolio';

interface ProjectsSectionProps {
  mode: 'overview' | 'page';
  onSelectProject: (project: ProjectItem) => void;
  onNavigate?: (page: PortfolioPage) => void;
  copy: PortfolioCopy['projects'];
}

const CATEGORIES: ProjectCategory[] = ['All', 'Web & Code', 'Systems & OS', 'Design & Media'];

function ProjectCard({
  project,
  onSelect,
  peekInsideLabel,
}: {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
  peekInsideLabel: string;
}) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-3xl border-2 border-[var(--vibe-border)] bg-[var(--vibe-surface)] shadow-[4px_4px_0px_0px_var(--vibe-shadow)] hover:-translate-y-1 transition-transform duration-200 ${
        project.featuredSpan === 'wide' ? 'lg:col-span-2' : 'lg:col-span-1'
      }`}
    >
      <div className="relative overflow-hidden bg-[var(--vibe-surface-alt)] border-b-2 border-[var(--vibe-border)] aspect-[4/3] lg:aspect-auto lg:h-[310px]">
        {!imageFailed ? (
          <img
            src={project.imageUrl}
            alt={project.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center">
            <Layers className="h-7 w-7 text-[var(--vibe-ink-subtle)]" aria-hidden="true" />
            <span className="font-display text-base font-bold text-[var(--vibe-ink)]">
              {project.title}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-6 md:p-7">
        <div>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[var(--vibe-kicker)]">
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{project.year}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[var(--vibe-ink-subtle)]">{project.role}</span>
          </div>

          <h3 className="mt-2 font-display text-xl md:text-2xl font-bold tracking-tight text-[var(--vibe-ink)]">
            {project.title}
          </h3>

          <p className="mt-2.5 text-sm md:text-[15px] leading-relaxed text-[var(--vibe-ink-muted)]">
            {project.summary}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-[var(--vibe-hairline)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-xs font-mono text-[var(--vibe-ink-subtle)] leading-relaxed">
            {project.stack.slice(0, 4).join(' · ')}
          </div>

          <button
            type="button"
            onClick={() => onSelect(project)}
            aria-label={`Inspect ${project.title} case study`}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 min-h-[36px] rounded-xl bg-[var(--vibe-accent-soft)] hover:bg-[var(--vibe-accent)] text-xs font-bold text-[var(--vibe-ink)] hover:text-[var(--vibe-accent-ink)] dark:text-[#FACC15] dark:hover:text-[#18181B] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--vibe-focus)] self-start sm:self-auto"
          >
            <span>{peekInsideLabel}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection({
  mode,
  onSelectProject,
  onNavigate,
  copy,
}: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = filterProjects(PROJECTS, selectedCategory, searchQuery);

  return (
    <section
      aria-labelledby="projects-heading"
      className={
        mode === 'page'
          ? 'py-10 md:py-14'
          : 'py-14 md:py-20 border-t-2 border-[var(--vibe-hairline)]'
      }
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold text-[var(--vibe-kicker)]">
              {copy.kicker}
            </p>
            <h2
              id="projects-heading"
              className="mt-2 font-display text-3xl md:text-4xl font-bold tracking-tight text-[var(--vibe-ink)]"
            >
              {copy.heading}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="group"
              aria-label="Filter projects by category"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-2xl bg-[var(--vibe-surface-alt)] border-2 border-[var(--vibe-border)]"
            >
              {CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={isActive}
                    className={`px-3.5 py-1.5 min-h-[36px] text-xs font-bold rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--vibe-focus)] ${
                      isActive
                        ? 'bg-[var(--vibe-accent)] text-[var(--vibe-accent-ink)]'
                        : 'text-[var(--vibe-ink-muted)] hover:text-[var(--vibe-ink)]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {mode === 'overview' && onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-bold text-[var(--vibe-kicker)] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{copy.seeAll}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {mode === 'page' && (
          <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="relative w-full sm:max-w-sm">
              <label htmlFor="project-search" className="sr-only">
                Search projects by title or technology
              </label>
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--vibe-ink-subtle)]"
                aria-hidden="true"
              />
              <input
                id="project-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={copy.searchPlaceholder}
                className="w-full rounded-2xl border-2 border-[var(--vibe-border)] bg-[var(--vibe-surface)] pl-10 pr-4 py-2.5 text-sm text-[var(--vibe-ink)] placeholder:text-[var(--vibe-ink-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--vibe-focus)]"
              />
            </div>

            <div className="text-xs font-mono tabular-nums text-[var(--vibe-ink-subtle)]">
              Showing {filtered.length} of {PROJECTS.length} builds
            </div>
          </div>
        )}

        {filtered.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {filtered.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={onSelectProject}
                peekInsideLabel={copy.peekInside}
              />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-3xl border-2 border-[var(--vibe-border)] bg-[var(--vibe-surface)] p-12 text-center shadow-[4px_4px_0px_0px_var(--vibe-shadow)]">
            <p className="font-display text-lg font-bold text-[var(--vibe-ink)]">
              {copy.emptyTitle}
            </p>
            <p className="mt-1.5 text-sm text-[var(--vibe-ink-muted)]">
              {copy.emptyHint}
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-5 inline-flex items-center justify-center px-5 py-2.5 min-h-[40px] rounded-xl border-2 border-[var(--vibe-border)] bg-[var(--vibe-accent)] hover:bg-[var(--vibe-accent-hover)] text-[var(--vibe-accent-ink)] text-xs font-bold transition-colors cursor-pointer"
            >
              {copy.resetFilters}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
