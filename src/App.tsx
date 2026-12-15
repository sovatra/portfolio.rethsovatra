import * as React from 'react';
import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { PROFILE, type PortfolioPage, type ProjectItem } from './data/portfolioData';
import { COPY_BY_LANG } from './data/translations';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { EducationSection } from './components/EducationSection';
import { ContactSection } from './components/ContactSection';
import { ProjectModal } from './components/ProjectModal';
import { Footer } from './components/Footer';
import { SeasonalCanvas } from './components/SeasonalCanvas';
import {
  parsePageFromHash,
  resolveEffectiveSeason,
  resolveInitialLanguage,
  resolveInitialSeason,
  resolveInitialTheme,
  type LanguageMode,
  type SeasonMode,
  type ThemeMode,
} from './utils/portfolio';

const PAGE_TRANSITION = {
  duration: 0.26,
  ease: [0.22, 1, 0.36, 1] as const,
};

export default function App() {
  const [activePage, setActivePage] = useState<PortfolioPage>(() => {
    if (typeof window === 'undefined') return 'home';
    return parsePageFromHash(window.location.hash);
  });

  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return 'light';
    const saved = window.localStorage.getItem('portfolio_theme');
    const prefersDark =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches;
    return resolveInitialTheme(saved, prefersDark);
  });

  const [language, setLanguage] = useState<LanguageMode>(() => {
    if (typeof window === 'undefined') return 'en';
    return resolveInitialLanguage(window.localStorage.getItem('portfolio_lang'));
  });

  const [seasonMode, setSeasonMode] = useState<SeasonMode>(() => {
    if (typeof window === 'undefined') return 'auto';
    return resolveInitialSeason(window.localStorage.getItem('portfolio_season'));
  });

  const [treeLightsBright, setTreeLightsBright] = useState(false);
  const [snowBurstNonce, setSnowBurstNonce] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const effectiveSeason = resolveEffectiveSeason(seasonMode);
  const copy = COPY_BY_LANG[language];

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('dark', 'theme-matcha', 'theme-sunset', 'theme-kampot', 'theme-mekong');
    if (theme === 'dark') {
      root.classList.add('dark');
    } else if (theme === 'matcha') {
      root.classList.add('theme-matcha');
    } else if (theme === 'sunset') {
      root.classList.add('theme-sunset');
    } else if (theme === 'kampot') {
      root.classList.add('theme-kampot');
    } else if (theme === 'mekong') {
      root.classList.add('dark', 'theme-mekong');
    }
    root.dataset.theme = theme;
    try {
      window.localStorage.setItem('portfolio_theme', theme);
    } catch {
      // Ignore storage write errors in restricted contexts
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language === 'km' ? 'km' : 'en';
    document.documentElement.dataset.lang = language;
    try {
      window.localStorage.setItem('portfolio_lang', language);
    } catch {
      // Ignore storage write errors in restricted contexts
    }
  }, [language]);

  useEffect(() => {
    document.documentElement.dataset.season = effectiveSeason;
    try {
      window.localStorage.setItem('portfolio_season', seasonMode);
    } catch {
      // Ignore storage write errors in restricted contexts
    }
  }, [seasonMode, effectiveSeason]);

  const handleToggleChristmasTree = () => {
    setTreeLightsBright((prev) => !prev);
    setSnowBurstNonce((prev) => prev + 1);
  };

  useEffect(() => {
    const handleHashChange = () => {
      setActivePage(parsePageFromHash(window.location.hash));
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page: PortfolioPage) => {
    setActivePage(page);
    const targetHash = `#${page}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`min-h-screen flex flex-col bg-[var(--vibe-bg)] text-[var(--vibe-ink)] transition-colors duration-200 ${
          language === 'km' ? 'font-khmer' : ''
        }`}
        data-active-page={activePage}
        data-theme={theme}
        data-lang={language}
        data-season={effectiveSeason}
      >
        <SeasonalCanvas
          season={effectiveSeason}
          theme={theme}
          burstNonce={snowBurstNonce}
        />

        <Navbar
          activePage={activePage}
          onNavigate={handleNavigate}
          theme={theme}
          onSelectTheme={setTheme}
          seasonMode={seasonMode}
          effectiveSeason={effectiveSeason}
          onSelectSeason={setSeasonMode}
          navLabels={copy.nav}
          brandName={PROFILE.name}
        />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePage}
              initial={{ opacity: 0, y: 14, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.99 }}
              transition={PAGE_TRANSITION}
            >
              {activePage !== 'home' && (
                <div className="mx-auto max-w-6xl px-6 pt-8">
                  <button
                    type="button"
                    onClick={() => handleNavigate('home')}
                    className="inline-flex items-center gap-2 text-xs font-bold text-[var(--vibe-ink-muted)] hover:text-[var(--vibe-kicker)] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{copy.backToOverview}</span>
                  </button>
                </div>
              )}

              {activePage === 'home' && (
                <>
                  <HeroSection
                    onNavigate={handleNavigate}
                    language={language}
                    onChangeLanguage={setLanguage}
                    season={effectiveSeason}
                    treeLightsBright={treeLightsBright}
                    onToggleChristmasTree={handleToggleChristmasTree}
                    copy={copy.hero}
                  />
                  <ProjectsSection
                    mode="overview"
                    onSelectProject={setSelectedProject}
                    onNavigate={handleNavigate}
                    copy={copy.projects}
                  />
                  <SkillsSection
                    mode="overview"
                    onNavigate={handleNavigate}
                    copy={copy.skills}
                  />
                  <EducationSection
                    mode="overview"
                    onNavigate={handleNavigate}
                    copy={copy.education}
                  />
                  <ContactSection mode="overview" copy={copy.contact} />
                </>
              )}

              {activePage === 'projects' && (
                <ProjectsSection
                  mode="page"
                  onSelectProject={setSelectedProject}
                  copy={copy.projects}
                />
              )}

              {activePage === 'skills' && (
                <SkillsSection mode="page" copy={copy.skills} />
              )}

              {activePage === 'education' && (
                <EducationSection mode="page" copy={copy.education} />
              )}

              {activePage === 'contact' && (
                <ContactSection mode="page" copy={copy.contact} />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer
          onNavigate={handleNavigate}
          navLabels={copy.nav}
          copy={copy.footer}
          language={language}
          onChangeLanguage={setLanguage}
        />

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        <SpeedInsights />
      </div>
    </MotionConfig>
  );
}
