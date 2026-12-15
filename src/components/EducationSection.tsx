import { ArrowRight } from 'lucide-react';
import { EDUCATION, type PortfolioPage } from '../data/portfolioData';
import type { PortfolioCopy } from '../data/translations';

interface EducationSectionProps {
  mode: 'overview' | 'page';
  onNavigate?: (page: PortfolioPage) => void;
  copy: PortfolioCopy['education'];
}

export function EducationSection({ mode, onNavigate, copy }: EducationSectionProps) {
  return (
    <section
      aria-labelledby="education-heading"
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
              id="education-heading"
              className="mt-2 font-display text-3xl md:text-4xl font-bold tracking-tight text-[var(--vibe-ink)]"
            >
              {copy.heading}
            </h2>
          </div>

          {mode === 'overview' && onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate('education')}
              className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-bold text-[var(--vibe-kicker)] hover:underline whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
            >
              <span>{copy.schoolStory}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {EDUCATION.map((edu) => (
            <article
              key={edu.id}
              className="flex flex-col justify-between rounded-3xl border-2 border-[var(--vibe-border)] bg-[var(--vibe-surface)] p-6 md:p-8 shadow-[4px_4px_0px_0px_var(--vibe-shadow)]"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--vibe-ink-subtle)]">
                  <span className="font-mono tabular-nums font-bold text-[var(--vibe-ink)] dark:text-[#FACC15]">
                    {edu.period}
                  </span>
                  <span>{edu.location}</span>
                </div>

                <h3 className="mt-3 font-display text-xl md:text-2xl font-bold tracking-tight text-[var(--vibe-ink)]">
                  {edu.degree}
                </h3>

                <p className="mt-1 text-sm font-bold text-[var(--vibe-kicker)]">
                  {edu.institution}
                </p>

                <p className="mt-1 text-xs text-[var(--vibe-ink-subtle)]">
                  {edu.field} · {edu.gpaOrHonors}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[var(--vibe-ink-muted)]">
                  {edu.thesisOrFocus}
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-[var(--vibe-hairline)] space-y-4">
                <div>
                  <h4 className="text-xs font-bold text-[var(--vibe-ink)]">
                    {copy.favoriteClasses}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--vibe-ink-subtle)]">
                    {edu.coursework.join(' · ')}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-[var(--vibe-ink)]">
                    {copy.goodMemories}
                  </h4>
                  <ul className="mt-1.5 space-y-1 text-xs leading-relaxed text-[var(--vibe-ink-muted)]">
                    {edu.highlights.map((item) => (
                      <li key={item}>— {item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
