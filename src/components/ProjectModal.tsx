import { useEffect, useState } from 'react';
import { ArrowUpRight, FolderGit2, Layers, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-2 border-[var(--vibe-border)] bg-[var(--vibe-surface)] text-[var(--vibe-ink)] shadow-[8px_8px_0px_0px_var(--vibe-shadow-accent)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b-2 border-[var(--vibe-hairline)] bg-[var(--vibe-surface)]/95 backdrop-blur-sm px-6 py-4">
          <div className="text-xs font-semibold text-[var(--vibe-kicker)]">
            <span>{project.category}</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{project.year}</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span className="text-[var(--vibe-ink-subtle)]">{project.role}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex items-center justify-center h-10 w-10 rounded-xl border-2 border-[var(--vibe-border)] bg-[var(--vibe-bg)] text-[var(--vibe-ink)] hover:bg-[var(--vibe-accent)] hover:text-[var(--vibe-accent-ink)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--vibe-focus)]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 md:p-8 space-y-6">
          <div className="overflow-hidden rounded-2xl border-2 border-[var(--vibe-border)] bg-[var(--vibe-surface-alt)] aspect-video max-h-[340px] w-full">
            {!imageFailed ? (
              <img
                src={project.imageUrl}
                alt={project.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center">
                <Layers className="h-8 w-8 text-[var(--vibe-ink-subtle)]" aria-hidden="true" />
                <span className="font-display text-lg font-bold">{project.title}</span>
              </div>
            )}
          </div>

          <div>
            <h2
              id="project-modal-title"
              className="font-display text-2xl md:text-3xl font-bold tracking-tight"
            >
              {project.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--vibe-ink-muted)]">
              {project.summary}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-[var(--vibe-hairline)] pt-6">
            <div>
              <h3 className="text-sm font-bold text-[var(--vibe-ink)]">
                How It Works Under the Hood
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--vibe-ink-muted)]">
                {project.architectureNote}
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-bold text-[var(--vibe-ink)]">
                  Fun Win
                </h3>
                <p className="mt-1 text-sm font-semibold text-[var(--vibe-kicker)]">
                  {project.impactMetric}
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-[var(--vibe-ink)]">
                  What’s Inside
                </h3>
                <ul className="mt-1.5 space-y-1 text-sm text-[var(--vibe-ink-muted)]">
                  {project.deliverables.map((item) => (
                    <li key={item}>— {item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--vibe-hairline)] pt-6">
            <div className="text-xs font-mono text-[var(--vibe-ink-subtle)]">
              {project.stack.join(' · ')}
            </div>

            <div className="flex items-center gap-3">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-xl border-2 border-[var(--vibe-border)] text-xs font-bold text-[var(--vibe-ink)] hover:bg-[var(--vibe-surface-alt)] transition-colors whitespace-nowrap shrink-0"
              >
                <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                <span>Code</span>
              </a>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-xl border-2 border-[var(--vibe-border)] bg-[var(--vibe-accent)] hover:bg-[var(--vibe-accent-hover)] text-[var(--vibe-accent-ink)] text-xs font-bold transition-colors whitespace-nowrap shrink-0"
              >
                <span>Try It Live</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
