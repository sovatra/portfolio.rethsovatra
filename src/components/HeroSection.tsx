import { useRef, useState, type PointerEvent } from 'react';
import { ArrowRight, Layers } from 'lucide-react';
import { HERO_METRICS, PROFILE, type PortfolioPage } from '../data/portfolioData';
import type { PortfolioCopy } from '../data/translations';
import {
  calculatePortraitTilt,
  type LanguageMode,
  type PortraitTilt,
  type ResolvedSeason,
} from '../utils/portfolio';
import { KbachBackdropPattern, KbachCornerOrnament } from './KhmerMotifs';
import { HeroSeasonalStage } from './HeroSeasonalStage';

interface HeroSectionProps {
  onNavigate: (page: PortfolioPage) => void;
  language: LanguageMode;
  onChangeLanguage: (lang: LanguageMode) => void;
  season: ResolvedSeason;
  treeLightsBright: boolean;
  onToggleChristmasTree: () => void;
  copy: PortfolioCopy['hero'];
}

const ZERO_TILT: PortraitTilt = { rotateX: 0, rotateY: 0, shiftX: 0, shiftY: 0 };

export function HeroSection({
  onNavigate,
  language,
  onChangeLanguage,
  season,
  treeLightsBright,
  onToggleChristmasTree,
  copy,
}: HeroSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const [tilt, setTilt] = useState<PortraitTilt>(ZERO_TILT);
  const [isHovered, setIsHovered] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return;
    setTilt(
      calculatePortraitTilt(
        event.clientX - rect.left,
        event.clientY - rect.top,
        rect.width,
        rect.height,
        6
      )
    );
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    setTilt(ZERO_TILT);
  };

  return (
    <section aria-labelledby="hero-heading" className="pt-10 pb-14 md:pt-14 md:pb-20">
      <div className="mx-auto max-w-6xl px-6">
        {/* Split-Screen Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Playful Typographic Hierarchy, Language Switch & Focal CTA */}
          <div className="lg:col-span-7 min-w-0 flex flex-col justify-between py-2">
            <div>
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs md:text-sm font-semibold text-[var(--vibe-kicker)] flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span>RUPP CS & Engineering</span>
                  <span aria-hidden="true">·</span>
                  <span>Web & Systems Builder</span>
                  <span aria-hidden="true">·</span>
                  <span>Content Creator</span>
                </p>

                <div
                  role="group"
                  aria-label="Language switch"
                  className="inline-flex items-center gap-1 p-1 rounded-xl border-2 border-[var(--vibe-border)] bg-[var(--vibe-surface)] shadow-[2px_2px_0px_0px_var(--vibe-shadow)] shrink-0"
                >
                  <button
                    type="button"
                    onClick={() => onChangeLanguage('en')}
                    aria-pressed={language === 'en'}
                    data-testid="lang-en-button"
                    className={`px-2.5 py-1 min-h-[28px] rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--vibe-focus)] ${
                      language === 'en'
                        ? 'bg-[var(--vibe-accent)] text-[var(--vibe-accent-ink)]'
                        : 'text-[var(--vibe-ink-muted)] hover:text-[var(--vibe-ink)]'
                    }`}
                  >
                    EN
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeLanguage('km')}
                    aria-pressed={language === 'km'}
                    data-testid="lang-km-button"
                    className={`px-2.5 py-1 min-h-[28px] rounded-lg font-khmer text-xs font-bold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--vibe-focus)] ${
                      language === 'km'
                        ? 'bg-[var(--vibe-accent)] text-[var(--vibe-accent-ink)]'
                        : 'text-[var(--vibe-ink-muted)] hover:text-[var(--vibe-ink)]'
                    }`}
                  >
                    ខ្មែរ
                  </button>
                </div>
              </div>

              <h1
                id="hero-heading"
                className={`font-display text-4xl sm:text-5xl lg:text-[3.2rem] font-bold tracking-tight leading-[1.14] text-[var(--vibe-ink)] max-w-2xl break-words ${
                  language === 'km'
                    ? 'text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.28]'
                    : ''
                }`}
              >
                {copy.greetingLead}{' '}
                <span className="relative inline-block max-w-full break-words">
                  <span className="relative z-10">{copy.highlightPhrase}</span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-1 h-3.5 bg-[var(--vibe-highlight)] -rotate-1 rounded-sm"
                  />
                </span>{' '}
                {copy.headlineTail}
              </h1>

              <p className="mt-6 text-base md:text-lg leading-relaxed text-[var(--vibe-ink-muted)] max-w-xl">
                {copy.lead}
              </p>
            </div>

            <div className="mt-8 pt-4 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3 min-h-[44px] rounded-2xl border-2 border-[var(--vibe-border)] bg-[var(--vibe-accent)] hover:bg-[var(--vibe-accent-hover)] text-[var(--vibe-accent-ink)] text-sm font-bold shadow-[3px_3px_0px_0px_var(--vibe-shadow-accent)] hover:-translate-y-0.5 active:translate-y-0 transition-transform duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--vibe-focus)]"
              >
                <span>{copy.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center px-5 py-3 min-h-[44px] rounded-2xl border-2 border-[var(--vibe-border)] bg-[var(--vibe-surface)] hover:bg-[var(--vibe-surface-alt)] text-sm font-bold text-[var(--vibe-ink)] shadow-[3px_3px_0px_0px_var(--vibe-shadow)] hover:-translate-y-0.5 active:translate-y-0 transition-transform duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--vibe-focus)]"
              >
                {copy.secondaryCta}
              </button>
            </div>
          </div>

          {/* Right Column: Pop-Art Cutout Portrait with Dot Grid, Soft Kbach Backdrop, Sticker Outline & Parallax Tilt */}
          <div className="lg:col-span-5 relative flex min-w-0">
            <KbachCornerOrnament className="pointer-events-none absolute -top-3 -left-3 h-7 w-7 text-[var(--vibe-kicker)] z-20" />
            <KbachCornerOrnament className="pointer-events-none absolute -bottom-3 -right-3 h-7 w-7 rotate-180 text-[var(--vibe-kicker)] z-20" />

            <div
              ref={frameRef}
              onPointerEnter={() => setIsHovered(true)}
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              data-testid="hero-portrait-card"
              style={{
                transform: `perspective(900px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
              }}
              className="group relative w-full overflow-hidden rounded-3xl border-2 border-[var(--vibe-border)] bg-[var(--vibe-accent)] shadow-[6px_6px_0px_0px_var(--vibe-shadow-accent)] aspect-[4/5] sm:aspect-[4/4.2] lg:aspect-auto lg:h-[440px] transition-transform duration-200 ease-out will-change-transform"
            >
              {/* Layer 1: Soft Kbach Geometric Pattern */}
              <KbachBackdropPattern
                className="pointer-events-none absolute inset-0 h-full w-full text-[var(--vibe-accent-ink)] opacity-[0.14] transition-transform duration-200 ease-out"
              />

              {/* Layer 2: Indie Notebook Dot Grid */}
              <div
                aria-hidden="true"
                className="hero-dot-grid pointer-events-none absolute inset-0 transition-transform duration-200 ease-out"
                style={{
                  transform: `translate3d(${-tilt.shiftX * 0.4}px, ${-tilt.shiftY * 0.4}px, 0)`,
                }}
              />

              {/* Layer 3: Soft Inner Frame Halo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-white/25"
              />

              {/* Layer 4: Seasonal Props, Christmas Tree & Card Flurries */}
              <HeroSeasonalStage
                season={season}
                treeLightsBright={treeLightsBright}
                onToggleChristmasTree={onToggleChristmasTree}
              />

              {/* Layer 5: White Sticker-Outlined Cutout with Parallax Lift */}
              {!imageFailed ? (
                <img
                  src={PROFILE.heroImage}
                  alt={PROFILE.heroImageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  style={{
                    transform: `translate3d(${tilt.shiftX}px, ${tilt.shiftY + (isHovered ? -2 : 4)}px, 0) scale(${isHovered ? 1.04 : 1.01})`,
                  }}
                  className="sticker-cutout pointer-events-none relative z-10 h-full w-full object-cover object-[center_62%] transition-transform duration-200 ease-out will-change-transform"
                />
              ) : (
                <div className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-3 p-8 text-center">
                  <Layers className="h-8 w-8 text-[var(--vibe-accent-ink)]" aria-hidden="true" />
                  <p className="font-display text-lg font-bold text-[var(--vibe-accent-ink)]">
                    {PROFILE.name}
                  </p>
                  <p className="text-xs text-[var(--vibe-accent-ink)]/80">{PROFILE.role}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Fun Facts / Metrics Strip */}
        <div className="mt-10 overflow-hidden rounded-2xl border-2 border-[var(--vibe-border)] bg-[var(--vibe-border)] grid grid-cols-2 lg:grid-cols-4 gap-0.5 shadow-[4px_4px_0px_0px_var(--vibe-shadow)]">
          {HERO_METRICS.map((metric, index) => {
            const localized = copy.metrics[index];
            return (
              <div key={metric.id} className="bg-[var(--vibe-surface)] p-5 md:p-6">
                <div className="font-mono tabular-nums text-2xl md:text-3xl font-bold text-[var(--vibe-ink)] dark:text-[#FACC15]">
                  {metric.value}
                </div>
                <div className="mt-1 text-sm font-bold text-[var(--vibe-ink)]">
                  {localized?.label ?? metric.label}
                </div>
                <div className="mt-0.5 text-xs text-[var(--vibe-ink-subtle)]">
                  {localized?.detail ?? metric.detail}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
