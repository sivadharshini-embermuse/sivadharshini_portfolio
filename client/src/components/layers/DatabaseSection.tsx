import { ChevronDown, Database, GraduationCap } from 'lucide-react';
import { useState } from 'react';
import type { ExperienceItem } from '../../types/portfolio';

export function DatabaseSection({ experience }: { experience: ExperienceItem[] }) {
  const [expandedId, setExpandedId] = useState<string>(experience[0]?.id ?? '');

  return (
    <section
      id="layer-database"
      aria-labelledby="heading-database"
      className="relative flex min-h-screen w-full flex-col justify-center px-6 py-28 sm:px-12 lg:px-16"
    >
      <div className="mx-auto w-full max-w-5xl">
        <div className="mb-14 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-warm">
              05 / Database Layer
            </p>
            <h2
              id="heading-database"
              className="mt-3 font-display text-[clamp(2.2rem,5vw,4.25rem)] font-bold leading-[1.02] tracking-[-0.035em] text-ink-primary"
            >
              Experience & Education
            </h2>
          </div>
          <p className="max-w-sm font-mono text-[11px] leading-relaxed text-ink-muted">
            SELECT * FROM records ORDER BY period DESC;
          </p>
        </div>

        {/* Vertical glowing record spine */}
        <div className="relative pl-6 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2 top-2 w-px bg-gradient-to-b from-warm/60 via-electric/35 to-transparent sm:left-3"
          />

          <div className="space-y-5">
            {experience.map((record) => {
              const isOpen = expandedId === record.id;
              const isEdu = record.type === 'education';

              return (
                <article
                  key={record.id}
                  className={`glass-panel relative rounded-2xl transition-all duration-300 ${
                    isOpen
                      ? isEdu
                        ? 'border-electric/45 shadow-electric'
                        : 'border-warm/45 shadow-warm'
                      : 'hover:border-white/20'
                  }`}
                >
                  {/* Glowing node dot on the spine */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[22px] top-7 h-3 w-3 rounded-full border-2 border-void sm:-left-[34px] ${
                      isEdu
                        ? 'bg-electric shadow-[0_0_12px_#2EE6FF]'
                        : 'bg-warm shadow-[0_0_12px_#FFB35C]'
                    }`}
                  />

                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setExpandedId(isOpen ? '' : record.id)}
                    className="flex w-full items-start justify-between gap-4 p-6 text-left sm:p-7"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.1em]">
                        <span className={isEdu ? 'text-electric' : 'text-warm'}>
                          {record.id}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full border border-white/10 px-2 py-0.5 text-[10px] text-ink-secondary">
                          {isEdu ? (
                            <GraduationCap className="h-3 w-3 text-electric" />
                          ) : (
                            <Database className="h-3 w-3 text-warm" />
                          )}
                          {record.type}
                        </span>
                        <span className="text-ink-muted">{record.period}</span>
                      </div>

                      <h3 className="mt-2 font-display text-xl font-bold tracking-[-0.02em] text-ink-primary sm:text-2xl">
                        {record.role}
                      </h3>
                      <p className="mt-1 text-sm text-ink-secondary">
                        {record.org}
                        {record.location ? (
                          <>
                            {' · '}
                            <span className="text-ink-muted">{record.location}</span>
                          </>
                        ) : null}
                      </p>
                    </div>

                    <ChevronDown
                      className={`mt-2 h-5 w-5 shrink-0 text-ink-muted transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-ink-primary' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="border-t border-white/[0.06] px-6 pb-6 pt-5 sm:px-7 sm:pb-7">
                      <p className="max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                        {record.summary}
                      </p>

                      {record.highlights.length > 0 && (
                        <ul className="mt-4 space-y-2">
                          {record.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm text-ink-primary/90"
                            >
                              <span
                                className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                                  isEdu ? 'bg-electric' : 'bg-warm'
                                }`}
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      <div className="mt-5 flex flex-wrap gap-2">
                        {record.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-ink-secondary"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
