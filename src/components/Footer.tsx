import { PROFILE, type PortfolioPage } from '../data/portfolioData';
import type { PortfolioCopy } from '../data/translations';
import type { LanguageMode } from '../utils/portfolio';
import { ArrowUp } from 'lucide-react';

declare global {
  namespace JSX {
    interface IntrinsicElements {
      footer: any;
      div: any;
      span: any;
      a: any;
      button: any;
    }
  }
}

interface FooterProps {
  onNavigate: (page: PortfolioPage) => void;
  navLabels: Record<PortfolioPage, string>;
  copy: PortfolioCopy['footer'];
  language: LanguageMode;
  onChangeLanguage: (lang: LanguageMode) => void;
}

const PAGE_IDS: PortfolioPage[] = ['home', 'projects', 'skills', 'education', 'contact'];

export function Footer({
  onNavigate,
  navLabels,
  copy,
  language,
  onChangeLanguage,
}: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t-2 border-[var(--vibe-hairline)] bg-[var(--vibe-bg)] transition-colors duration-200">
      <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-start sm:items-center justify-between gap-6 px-6 py-8">
        <div className="text-xs text-[var(--vibe-ink-subtle)]">
          <span className="font-bold text-[var(--vibe-ink)]">
            {PROFILE.name}
          </span>
          <span className="mx-2" aria-hidden="true">·</span>
          <span>{copy.tagline}</span>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs font-semibold text-[var(--vibe-ink-subtle)]">
          {PAGE_IDS.map((pageId) => (
            <a
              key={pageId}
              href={`#${pageId}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(pageId);
              }}
              className="hover:text-[var(--vibe-ink)] transition-colors"
            >
              {navLabels[pageId]}
            </a>
          ))}

          <button
            type="button"
            onClick={() => onChangeLanguage(language === 'en' ? 'km' : 'en')}
            aria-label={language === 'en' ? 'Switch to Khmer language' : 'Switch to English language'}
            className="font-khmer font-bold text-[var(--vibe-kicker)] hover:underline cursor-pointer"
          >
            {language === 'en' ? 'ខ្មែរ' : 'EN'}
          </button>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="inline-flex items-center gap-1 text-[var(--vibe-ink-muted)] hover:text-[var(--vibe-kicker)] transition-colors cursor-pointer"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{copy.top}</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
