import { ArrowUpRight, Server } from 'lucide-react';
import { playPulseTone } from '../../services/sound';
import type { ProjectItem } from '../../types/portfolio';

interface ServicesSectionProps {
  projects: ProjectItem[];
  onOpenProject: (project: ProjectItem) => void;
}

export function ServicesSection({ projects, onOpenProject }: ServicesSectionProps) {
  return (
    <section
      id="layer-services"
      aria-labelledby="heading-services"
      className="relative flex min-h-screen w-full flex-col justify-center px-6 py-28 sm:px-12 lg:px-16"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="mb-14 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-electric">
              04 / Services Mesh
            </p>
            <h2
              id="heading-services"
              className="mt-3 font-display text-[clamp(2.2rem,5vw,4.25rem)] font-bold leading-[1.02] tracking-[-0.035em] text-ink-primary"
            >
              Project Server Stations
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
            Each shipped system operates as its own service node. Open any station to
            inspect the problem, implementation, result, and animated architecture diagram.
          </p>
        </div>

        {/* Asymmetric horizontal-rail server stations (NOT a plain card grid) */}
        <div className="space-y-4">
          {projects.map((project, idx) => {
            const isWarm = project.accent === 'warm';
            const stagger =
              idx % 2 === 1
                ? 'w-full md:ml-10 md:w-[calc(100%-2.5rem)] lg:ml-20 lg:w-[calc(100%-5rem)]'
                : 'w-full md:mr-10 md:w-[calc(100%-2.5rem)] lg:mr-20 lg:w-[calc(100%-5rem)]';

            return (
              <button
                key={project.id}
                type="button"
                onClick={() => {
                  playPulseTone(isWarm ? 440 : 587, 0.1, 0.03);
                  onOpenProject(project);
                }}
                className={`glass-panel group relative flex flex-col gap-5 overflow-hidden rounded-2xl p-6 text-left transition-all duration-300 sm:flex-row sm:items-center sm:justify-between sm:p-7 ${stagger} ${
                  isWarm
                    ? 'hover:border-warm/50 hover:shadow-warm'
                    : 'hover:border-electric/50 hover:shadow-electric'
                }`}
              >
                <div className="flex items-start gap-4 sm:items-center">
                  {/* Station beacon block */}
                  <div
                    className={`flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl border font-mono text-[10px] ${
                      isWarm
                        ? 'border-warm/35 bg-warm/10 text-warm'
                        : 'border-electric/35 bg-electric/10 text-electric'
                    }`}
                  >
                    <Server className="h-4 w-4" />
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em]">
                      <span className={isWarm ? 'text-warm' : 'text-electric'}>
                        {project.stationCode}
                      </span>
                      <span className="text-ink-muted">·</span>
                      <span className="text-ink-muted">{project.status}</span>
                    </div>
                    <h3 className="mt-1 font-display text-xl font-bold tracking-[-0.02em] text-ink-primary sm:text-2xl">
                      {project.name}
                    </h3>
                    <p className="mt-1 text-sm text-ink-secondary">{project.subtitle}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-end">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-ink-secondary"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.1em] ${
                      isWarm ? 'text-warm' : 'text-electric'
                    }`}
                  >
                    <span>Inspect</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
