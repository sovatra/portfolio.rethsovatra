import { useEffect, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  CloudRain,
  Coffee,
  Compass,
  Flame,
  Flower2,
  Menu,
  Moon,
  Snowflake,
  Sparkles,
  Sun,
  Sunset,
  X,
} from 'lucide-react';
import type { PortfolioPage } from '../data/portfolioData';
import {
  SEASON_OPTIONS,
  THEME_OPTIONS,
  type ResolvedSeason,
  type SeasonMode,
  type ThemeMode,
} from '../utils/portfolio';

interface NavbarProps {
  activePage: PortfolioPage;
  onNavigate: (page: PortfolioPage) => void;
  theme: ThemeMode;
  onSelectTheme: (theme: ThemeMode) => void;
  seasonMode: SeasonMode;
  effectiveSeason: ResolvedSeason;
  onSelectSeason: (season: SeasonMode) => void;
  navLabels: Record<PortfolioPage, string>;
  brandName: string;
}

const PAGE_IDS: PortfolioPage[] = ['home', 'projects', 'skills', 'education', 'contact'];

function ThemeIcon({ mode, className = 'h-4 w-4' }: { mode: ThemeMode; className?: string }) {
  if (mode === 'dark') {
    return <Moon className={className} aria-hidden="true" />;
  }
  if (mode === 'matcha') {
    return <Coffee className={className} aria-hidden="true" />;
  }
  if (mode === 'sunset') {
    return <Sunset className={className} aria-hidden="true" />;
  }
  if (mode === 'kampot') {
    return <Flame className={className} aria-hidden="true" />;
  }
  if (mode === 'mekong') {
    return <Compass className={className} aria-hidden="true" />;
  }
  return <Sun className={className} aria-hidden="true" />;
}

function SeasonIcon({ season, className = 'h-3.5 w-3.5' }: { season: ResolvedSeason; className?: string }) {
  if (season === 'christmas') return <Snowflake className={className} aria-hidden="true" />;
  if (season === 'spring' || season === 'khmer_new_year') {
    return <Flower2 className={className} aria-hidden="true" />;
  }
  if (season === 'monsoon') return <CloudRain className={className} aria-hidden="true" />;
  if (season === 'water_festival') return <Sparkles className={className} aria-hidden="true" />;
  return null;
}

export function Navbar({
  activePage,
  onNavigate,
  theme,
  onSelectTheme,
  seasonMode,
  effectiveSeason,
  onSelectSeason,
  navLabels,
  brandName,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const pickerRef = useRef<HTMLDivElement>(null);

  const activeTheme = THEME_OPTIONS.find((item) => item.id === theme) ?? THEME_OPTIONS[0];
  const activeSeasonMeta = SEASON_OPTIONS.find((item) => item.id === effectiveSeason);

  useEffect(() => {
    if (!themeMenuOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(event.target as Node)) {
        setThemeMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setThemeMenuOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [themeMenuOpen]);

  const handleNavClick = (page: PortfolioPage) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    setThemeMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b-2 border-[var(--vibe-hairline)] bg-[var(--vibe-header-bg)] backdrop-blur-md transition-colors duration-200">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-3.5">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="font-display text-lg font-bold tracking-tight text-[var(--vibe-ink)] hover:text-[var(--vibe-kicker)] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--vibe-focus)] rounded-sm"
        >
          {brandName}
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-semibold"
        >
          {PAGE_IDS.map((pageId) => {
            const isActive = activePage === pageId;
            return (
              <a
                key={pageId}
                href={`#${pageId}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(pageId);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--vibe-focus)] rounded-sm ${
                  isActive
                    ? 'text-[var(--vibe-ink)]'
                    : 'text-[var(--vibe-ink-muted)] hover:text-[var(--vibe-ink)]'
                }`}
              >
                {navLabels[pageId]}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[3px] rounded-full bg-[var(--vibe-accent)] transition-transform duration-150 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action (6-Vibe Dropdown Picker) + Mobile Menu Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <div ref={pickerRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setThemeMenuOpen((prev) => !prev);
                setMobileMenuOpen(false);
              }}
              aria-label={`Change theme vibe (current: ${activeTheme.label})`}
              aria-haspopup="menu"
              aria-expanded={themeMenuOpen}
              aria-controls="vibe-theme-menu"
              data-testid="theme-picker-button"
              className="inline-flex items-center justify-center gap-2 px-3.5 py-2 min-h-[40px] rounded-xl border-2 border-[var(--vibe-border)] bg-[var(--vibe-surface)] text-xs font-bold text-[var(--vibe-ink)] shadow-[2px_2px_0px_0px_var(--vibe-shadow)] hover:-translate-y-0.5 active:translate-y-0 transition-transform duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--vibe-focus)]"
            >
              <span className="text-[var(--vibe-kicker)]">
                <ThemeIcon mode={theme} className="h-4 w-4" />
              </span>
              <span className="hidden sm:inline">{activeTheme.label}</span>
              {effectiveSeason !== 'off' && (
                <span className="text-[var(--vibe-kicker)]">
                  <SeasonIcon season={effectiveSeason} className="h-3.5 w-3.5" />
                </span>
              )}
              <ChevronDown
                className={`h-3.5 w-3.5 text-[var(--vibe-ink-subtle)] transition-transform duration-150 ${
                  themeMenuOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {themeMenuOpen && (
              <div
                id="vibe-theme-menu"
                role="menu"
                aria-label="Theme vibes and seasons"
                data-testid="theme-picker-menu"
                className="absolute right-0 mt-2.5 w-80 max-w-[calc(100vw-2rem)] rounded-2xl border-2 border-[var(--vibe-border)] bg-[var(--vibe-surface)] p-1.5 shadow-[5px_5px_0px_0px_var(--vibe-shadow)] z-50 max-h-[82vh] overflow-y-auto"
              >
                <div className="px-2.5 pt-1.5 pb-1 text-[11px] font-bold text-[var(--vibe-ink-subtle)]">
                  Pick a Vibe
                </div>
                <div className="space-y-1">
                  {THEME_OPTIONS.map((option) => {
                    const isSelected = option.id === theme;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        role="menuitemradio"
                        aria-checked={isSelected}
                        data-testid={`theme-option-${option.id}`}
                        onClick={() => {
                          onSelectTheme(option.id);
                          setThemeMenuOpen(false);
                        }}
                        className={`flex w-full items-center justify-between gap-2.5 rounded-xl px-2.5 py-2 min-h-[44px] text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--vibe-focus)] ${
                          isSelected
                            ? 'bg-[var(--vibe-accent)] text-[var(--vibe-accent-ink)]'
                            : 'text-[var(--vibe-ink)] hover:bg-[var(--vibe-surface-alt)]'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className={`shrink-0 ${
                              isSelected ? 'text-[var(--vibe-accent-ink)]' : 'text-[var(--vibe-kicker)]'
                            }`}
                          >
                            <ThemeIcon mode={option.id} className="h-4 w-4" />
                          </span>
                          <div className="min-w-0">
                            <div className="text-xs font-bold leading-tight truncate">
                              {option.label}
                            </div>
                            <div
                              className={`text-[11px] leading-tight truncate mt-0.5 ${
                                isSelected
                                  ? 'text-[var(--vibe-accent-ink)]/80'
                                  : 'text-[var(--vibe-ink-subtle)]'
                              }`}
                            >
                              {option.hint}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <span
                            aria-hidden="true"
                            className="inline-flex items-center gap-0.5 rounded-md border border-black/15 p-0.5 bg-white/75"
                          >
                            <span
                              className="h-2.5 w-2.5 rounded-[3px] border border-black/20"
                              style={{ backgroundColor: option.previewBg }}
                            />
                            <span
                              className="h-2.5 w-2.5 rounded-[3px] border border-black/20"
                              style={{ backgroundColor: option.previewAccent }}
                            />
                          </span>
                          {isSelected && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Season Mode Switcher */}
                <div className="mt-2 border-t border-[var(--vibe-hairline)] pt-2 px-1.5 pb-1">
                  <div className="flex items-center justify-between px-1 pb-1.5">
                    <span className="text-[11px] font-bold text-[var(--vibe-ink-subtle)]">
                      Season Atmosphere
                    </span>
                    <span className="text-[11px] font-semibold text-[var(--vibe-kicker)]">
                      {activeSeasonMeta?.shortLabel ?? 'Off'}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-1" role="group" aria-label="Season mode">
                    {SEASON_OPTIONS.map((option) => {
                      const isSeasonActive = option.id === seasonMode;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => {
                            onSelectSeason(option.id);
                          }}
                          aria-pressed={isSeasonActive}
                          data-testid={`season-option-${option.id}`}
                          title={option.hint}
                          className={`flex items-center justify-between gap-1.5 rounded-lg px-2.5 py-2 min-h-[36px] text-left text-xs font-bold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--vibe-focus)] ${
                            option.id === 'auto' ? 'col-span-2' : ''
                          } ${
                            isSeasonActive
                              ? 'bg-[var(--vibe-accent)] text-[var(--vibe-accent-ink)]'
                              : 'bg-[var(--vibe-bg)] text-[var(--vibe-ink-muted)] hover:bg-[var(--vibe-surface-alt)] hover:text-[var(--vibe-ink)]'
                          }`}
                        >
                          <span className="truncate">{option.label}</span>
                          {isSeasonActive && <Check className="h-3 w-3 shrink-0" aria-hidden="true" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen((prev) => !prev);
              setThemeMenuOpen(false);
            }}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex md:hidden items-center justify-center h-11 w-11 rounded-xl border-2 border-[var(--vibe-border)] bg-[var(--vibe-surface)] text-[var(--vibe-ink)] shadow-[2px_2px_0px_0px_var(--vibe-shadow)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--vibe-focus)]"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t-2 border-[var(--vibe-hairline)] bg-[var(--vibe-surface)] px-6 py-4"
        >
          <div className="flex flex-col gap-1.5">
            {PAGE_IDS.map((pageId) => {
              const isActive = activePage === pageId;
              return (
                <a
                  key={pageId}
                  href={`#${pageId}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(pageId);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center justify-between px-3.5 py-3 min-h-[44px] rounded-xl text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[var(--vibe-accent)] text-[var(--vibe-accent-ink)]'
                      : 'text-[var(--vibe-ink-muted)] hover:bg-[var(--vibe-surface-alt)]'
                  }`}
                >
                  <span>{navLabels[pageId]}</span>
                  {isActive && (
                    <span className="text-xs font-mono">Active</span>
                  )}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
