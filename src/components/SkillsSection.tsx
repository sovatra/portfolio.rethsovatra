import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { MORE_INFO, SKILLS, type PortfolioPage, type SkillDomain } from '../data/portfolioData';
import type { PortfolioCopy } from '../data/translations';
import { filterSkills } from '../utils/portfolio';

interface SkillsSectionProps {
  mode: 'overview' | 'page';
  onNavigate?: (page: PortfolioPage) => void;
  copy: PortfolioCopy['skills'];
}

const DOMAINS: SkillDomain[] = ['All', 'Coding & Web', 'Systems & Office', 'Media & Content'];

export function SkillsSection({ mode, onNavigate, copy }: SkillsSectionProps) {
  const [activeDomain, setActiveDomain] = useState<SkillDomain>('All');

  const visibleSkills = filterSkills(SKILLS, activeDomain);

  return (
    <section
      aria-labelledby="skills-heading"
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
              id="skills-heading"
              className="mt-2 font-display text-3xl md:text-4xl font-bold tracking-tight text-[var(--vibe-ink)]"
            >
              {copy.heading}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="group"
              aria-label="Filter skills by domain"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-2xl bg-[var(--vibe-surface-alt)] border-2 border-[var(--vibe-border)]"
            >
              {DOMAINS.map((domain) => {
                const isActive = activeDomain === domain;
                return (
                  <button
                    key={domain}
                    type="button"
                    onClick={() => setActiveDomain(domain)}
                    aria-pressed={isActive}
                    className={`px-3.5 py-1.5 min-h-[36px] text-xs font-bold rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--vibe-focus)] ${
                      isActive
                        ? 'bg-[var(--vibe-accent)] text-[var(--vibe-accent-ink)]'
                        : 'text-[var(--vibe-ink-muted)] hover:text-[var(--vibe-ink)]'
                    }`}
                  >
                    {domain}
                  </button>
                );
              })}
            </div>

            {mode === 'overview' && onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('skills')}
                className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-bold text-[var(--vibe-kicker)] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{copy.fullToolkit}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleSkills.map((skill, index) => (
            <article
              key={skill.id}
              className="flex flex-col justify-between rounded-3xl border-2 border-[var(--vibe-border)] bg-[var(--vibe-surface)] p-6 shadow-[4px_4px_0px_0px_var(--vibe-shadow)] hover:-translate-y-1 transition-transform duration-200"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-medium text-[var(--vibe-kicker)]">
                  <span>{skill.domain}</span>
                  <span className="font-mono tabular-nums text-[var(--vibe-ink-subtle)]">
                    0{index + 1} · {skill.yearsExperience}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-lg font-bold tracking-tight text-[var(--vibe-ink)]">
                  {skill.name}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[var(--vibe-ink-muted)]">
                  {skill.summary}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[var(--vibe-hairline)] flex items-center justify-between gap-3">
                <span className="text-xs font-mono text-[var(--vibe-ink-subtle)]">
                  {skill.tools.join(' · ')}
                </span>
                <span className="text-xs font-bold text-[var(--vibe-positive)] whitespace-nowrap shrink-0">
                  {skill.levelLabel}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Work Style, Collaboration & Adaptability Strip from CV */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          {MORE_INFO.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border-2 border-[var(--vibe-hairline)] bg-[var(--vibe-surface)] px-5 py-4"
            >
              <div className="text-xs font-bold text-[var(--vibe-kicker)]">
                {item.label}
              </div>
              <p className="mt-1 text-sm font-medium text-[var(--vibe-ink)]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
