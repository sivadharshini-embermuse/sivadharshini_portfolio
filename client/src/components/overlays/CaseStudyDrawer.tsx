import { ExternalLink, Github, X } from 'lucide-react';
import { useEffect } from 'react';
import type { ProjectItem } from '../../types/portfolio';
import { ArchitectureDiagram } from './ArchitectureDiagram';

interface CaseStudyDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function CaseStudyDrawer({ project, onClose }: CaseStudyDrawerProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [project]);

  if (!project) return null;

  const isWarm = project.accent === 'warm';

  return (
    <div
      className="fixed inset-0 z-[70] flex justify-end bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <div
        className="glass-panel-strong relative flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-white/10 p-6 sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-6">
          <div>
            <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.14em]">
              <span className={isWarm ? 'text-warm' : 'text-electric'}>
                {project.stationCode}
              </span>
              <span className="text-ink-muted">/</span>
              <span className="rounded border border-white/10 px-2 py-0.5 text-[10px] text-ink-secondary">
                {project.status}
              </span>
            </div>
            <h3
              id="case-study-title"
              className="mt-3 font-display text-2xl font-bold tracking-[-0.03em] text-ink-primary sm:text-3xl"
            >
              {project.name}
            </h3>
            <p className="mt-1.5 text-sm text-ink-secondary">{project.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 text-ink-secondary transition-colors hover:border-electric/45 hover:text-ink-primary"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Animated architecture diagram */}
        <div className="mt-6">
          <ArchitectureDiagram
            nodes={project.architecture.nodes}
            edges={project.architecture.edges}
          />
        </div>

        {/* Narrative sections */}
        <div className="mt-7 space-y-6">
          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-warm">
              01 · Problem
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
              {project.problem}
            </p>
          </div>

          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-electric">
              02 · What I Built
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
              {project.built}
            </p>
          </div>

          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
              03 · Result
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-ink-primary sm:text-[15px]">
              {project.result}
            </p>
          </div>

          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
              04 · Tech Stack
            </h4>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {project.tech.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-ink-secondary"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Links */}
        <div className="mt-8 flex flex-wrap gap-3 border-t border-white/[0.08] pt-6">
          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-electric/50 bg-electric/15 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.1em] text-electric transition-colors hover:bg-electric/25"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Live Link
            </a>
          )}
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 font-mono text-xs uppercase tracking-[0.1em] text-ink-primary transition-colors hover:border-white/35"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
