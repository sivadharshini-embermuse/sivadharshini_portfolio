import {
  Activity,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Sparkles,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { playPulseTone } from '../../services/sound';
import type { ApiResult, SkillItem } from '../../types/portfolio';

interface ApiGatewaySectionProps {
  skills: SkillItem[];
  onFetchSkill: (slug: string) => Promise<ApiResult<SkillItem>>;
  onSelectProjectById: (projectId: string) => void;
}

interface SkillGroupDef {
  id: string;
  label: string;
  tone: 'electric' | 'warm';
  slugs: string[];
}

const SKILL_GROUPS: SkillGroupDef[] = [
  {
    id: 'frontend',
    label: 'Frontend',
    tone: 'electric',
    slugs: ['react', 'javascript', 'html', 'css'],
  },
  {
    id: 'backend',
    label: 'Backend & Language',
    tone: 'warm',
    slugs: ['nodejs', 'python'],
  },
  {
    id: 'database',
    label: 'Database',
    tone: 'electric',
    slugs: ['mongodb', 'mysql'],
  },
];

const BADGE_MAP: Record<string, string> = {
  react: 'Re',
  javascript: 'JS',
  html: 'H5',
  css: 'C3',
  nodejs: 'Nd',
  python: 'Py',
  mongodb: 'MG',
  mysql: 'SQ',
};

function getBadgeText(skill: SkillItem): string {
  return BADGE_MAP[skill.slug] ?? skill.name.slice(0, 2).toUpperCase();
}

export function ApiGatewaySection({
  skills,
  onFetchSkill,
  onSelectProjectById,
}: ApiGatewaySectionProps) {
  const [selectedSlug, setSelectedSlug] = useState<string>(skills[0]?.slug ?? 'react');
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<ApiResult<SkillItem> | null>(null);

  useEffect(() => {
    if (skills.length > 0 && !skills.some((s) => s.slug === selectedSlug)) {
      setSelectedSlug(skills[0].slug);
    }
  }, [skills, selectedSlug]);

  const handleSelectEndpoint = async (slug: string) => {
    setSelectedSlug(slug);
    setLoading(true);
    playPulseTone(540, 0.07, 0.025);
    try {
      const result = await onFetchSkill(slug);
      setResponse(result);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!response && skills.length > 0) {
      void handleSelectEndpoint(skills[0].slug);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [skills.length]);

  const skillBySlug = useMemo(
    () => new Map(skills.map((skill) => [skill.slug, skill])),
    [skills]
  );

  const groupedSkills = useMemo(() => {
    const used = new Set<string>();
    const groups = SKILL_GROUPS.map((group) => {
      const items = group.slugs
        .map((slug) => skillBySlug.get(slug))
        .filter((item): item is SkillItem => Boolean(item));
      items.forEach((item) => used.add(item.slug));
      return { ...group, items };
    }).filter((group) => group.items.length > 0);

    const extra = skills.filter((skill) => !used.has(skill.slug));
    if (extra.length > 0) {
      groups.push({
        id: 'other',
        label: 'Additional',
        tone: 'electric',
        slugs: extra.map((s) => s.slug),
        items: extra,
      });
    }

    return groups;
  }, [skills, skillBySlug]);

  const activeSkill =
    response?.data ?? skills.find((item) => item.slug === selectedSlug) ?? skills[0];

  const activeBadge = activeSkill ? getBadgeText(activeSkill) : 'AP';

  return (
    <section
      id="layer-gateway"
      aria-labelledby="heading-gateway"
      className="relative flex min-h-screen w-full flex-col justify-center px-6 py-24 sm:px-12 lg:px-16"
    >
      <div className="mx-auto w-full max-w-6xl">
        {/* Compact high-contrast section header */}
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-electric">
              03 / API Gateway
            </p>
            <h2
              id="heading-gateway"
              className="mt-2 font-display text-[clamp(2rem,4.4vw,3.6rem)] font-bold leading-[1.04] tracking-[-0.03em] text-ink-primary"
            >
              Skills as Live Endpoints
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ink-secondary">
            Click any skill tile to query the real Node.js API and see where it was used.
          </p>
        </div>

        {/* Balanced 2-column laptop layout: left tile groups, right same-height response panel */}
        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12 lg:gap-6">
          {/* LEFT: 2-column grouped skill tiles */}
          <div
            role="tablist"
            aria-label="Skill API endpoints"
            className="flex flex-col justify-between gap-5 lg:col-span-6"
          >
            {groupedSkills.map((group) => {
              const isWarmGroup = group.tone === 'warm';
              return (
                <div key={group.id} className="space-y-2.5">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isWarmGroup
                          ? 'bg-warm shadow-[0_0_8px_#FFB35C]'
                          : 'bg-electric shadow-[0_0_8px_#2EE6FF]'
                      }`}
                      aria-hidden="true"
                    />
                    <h3
                      className={`font-mono text-[11px] font-medium uppercase tracking-[0.16em] ${
                        isWarmGroup ? 'text-warm' : 'text-electric'
                      }`}
                    >
                      {group.label}
                    </h3>
                    <span
                      className="h-px flex-1 bg-gradient-to-r from-white/15 to-transparent"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {group.items.map((skill) => {
                      const active = skill.slug === selectedSlug;
                      const badge = getBadgeText(skill);

                      return (
                        <button
                          key={skill.slug}
                          role="tab"
                          aria-selected={active}
                          type="button"
                          onClick={() => void handleSelectEndpoint(skill.slug)}
                          className={`group relative flex items-center gap-3.5 overflow-hidden rounded-2xl border p-4 text-left backdrop-blur-xl transition-all duration-200 ${
                            active
                              ? 'border-electric bg-electric/[0.14] shadow-[0_0_28px_-6px_rgba(46,230,255,0.55),inset_0_1px_0_rgba(255,255,255,0.16)]'
                              : isWarmGroup
                                ? 'border-warm/25 bg-[#0C101A]/75 hover:-translate-y-0.5 hover:border-warm/65 hover:bg-warm/[0.09] hover:shadow-[0_0_22px_-8px_rgba(255,179,92,0.45)]'
                                : 'border-white/[0.14] bg-[#0C101A]/75 hover:-translate-y-0.5 hover:border-electric/60 hover:bg-electric/[0.08] hover:shadow-[0_0_22px_-8px_rgba(46,230,255,0.45)]'
                          }`}
                        >
                          {/* Subtle top sheen */}
                          <span
                            aria-hidden="true"
                            className={`pointer-events-none absolute inset-x-0 top-0 h-px ${
                              active
                                ? 'bg-gradient-to-r from-transparent via-electric to-transparent'
                                : isWarmGroup
                                  ? 'bg-gradient-to-r from-transparent via-warm/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100'
                                  : 'bg-gradient-to-r from-transparent via-electric/45 to-transparent opacity-0 transition-opacity group-hover:opacity-100'
                            }`}
                          />

                          {/* Luminous letter badge */}
                          <span
                            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border font-display text-sm font-bold tracking-tight transition-all duration-200 ${
                              active
                                ? 'border-electric bg-electric text-void shadow-[0_0_18px_rgba(46,230,255,0.6)]'
                                : isWarmGroup
                                  ? 'border-warm/45 bg-warm/15 text-warm group-hover:bg-warm/25'
                                  : 'border-electric/40 bg-electric/15 text-electric group-hover:bg-electric/25'
                            }`}
                          >
                            {badge}
                          </span>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <span
                                className={`truncate font-display text-[15px] font-bold tracking-[-0.01em] ${
                                  active
                                    ? 'text-ink-primary'
                                    : 'text-ink-primary/95 group-hover:text-ink-primary'
                                }`}
                              >
                                {skill.name}
                              </span>
                              <span
                                aria-hidden="true"
                                className={`h-2 w-2 shrink-0 rounded-full transition-all ${
                                  active
                                    ? 'bg-electric shadow-[0_0_10px_#2EE6FF]'
                                    : 'bg-white/15 group-hover:bg-electric/70'
                                }`}
                              />
                            </div>
                            <p
                              className={`mt-1 truncate font-mono text-[10.5px] ${
                                active ? 'text-electric' : 'text-ink-muted group-hover:text-ink-secondary'
                              }`}
                            >
                              {skill.method} {skill.endpoint}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* RIGHT: Same-height dark glass response panel (no raw JSON) */}
          <div
            role="tabpanel"
            aria-live="polite"
            className="relative flex flex-col overflow-hidden rounded-2xl border border-electric/30 bg-[#0A0F1A]/78 backdrop-blur-xl shadow-[0_0_40px_-14px_rgba(46,230,255,0.35),inset_0_1px_0_rgba(255,255,255,0.1)] lg:col-span-6"
          >
            {/* Top route + real HTTP status bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.1] bg-white/[0.025] px-5 py-3.5 font-mono text-[11px]">
              <div className="flex min-w-0 items-center gap-2.5">
                {loading ? (
                  <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin text-electric" />
                ) : (
                  <Activity className="h-3.5 w-3.5 shrink-0 text-electric" />
                )}
                <span className="rounded bg-electric/15 px-1.5 py-0.5 text-[10px] font-medium text-electric">
                  {activeSkill?.method ?? 'GET'}
                </span>
                <span className="truncate text-ink-primary">
                  {activeSkill?.endpoint ?? '/api/skills'}
                </span>
              </div>

              {response && (
                <div className="flex items-center gap-2.5">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] uppercase tracking-[0.06em] ${
                      response.source === 'live'
                        ? 'border-electric/50 bg-electric/15 text-electric'
                        : 'border-warm/50 bg-warm/15 text-warm'
                    }`}
                  >
                    <CheckCircle2 className="h-3 w-3" />
                    {response.status}{' '}
                    {response.source === 'live' ? 'LIVE' : response.source.toUpperCase()}
                  </span>
                  <span className="text-ink-secondary">{response.latencyMs}ms</span>
                </div>
              )}
            </div>

            {/* Body */}
            {activeSkill && (
              <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                <div className="space-y-5">
                  {/* Skill identity header */}
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-electric/50 bg-electric/15 font-display text-lg font-bold text-electric shadow-[0_0_24px_-6px_rgba(46,230,255,0.65)]">
                      {activeBadge}
                    </div>
                    <div>
                      <span className="inline-block rounded-full border border-warm/35 bg-warm/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-warm">
                        {activeSkill.category}
                      </span>
                      <h3 className="mt-1 font-display text-2xl font-bold tracking-[-0.02em] text-ink-primary sm:text-[28px]">
                        {activeSkill.name}
                      </h3>
                    </div>
                  </div>

                  {/* Summary */}
                  <p className="text-[15px] leading-relaxed text-ink-primary/85">
                    {activeSkill.summary}
                  </p>

                  {/* Tools chips */}
                  {activeSkill.tools.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {activeSkill.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-full border border-electric/30 bg-electric/[0.08] px-3 py-1 font-mono text-[11px] text-electric"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Used in project cards (soft amber tint) or real highlights */}
                <div className="space-y-3 border-t border-white/[0.08] pt-5">
                  {activeSkill.usedIn && activeSkill.usedIn.length > 0 ? (
                    <>
                      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-warm">
                        Used in
                      </p>
                      <div className="space-y-2.5">
                        {activeSkill.usedIn.map((usage) => (
                          <button
                            key={`${usage.projectId}-${usage.projectName}`}
                            type="button"
                            onClick={() => onSelectProjectById(usage.projectId)}
                            className="group flex w-full items-start justify-between gap-3 rounded-xl border border-warm/30 bg-warm/[0.08] p-4 text-left transition-all duration-200 hover:border-warm/65 hover:bg-warm/[0.14] hover:shadow-[0_0_24px_-10px_rgba(255,179,92,0.55)]"
                          >
                            <div className="min-w-0">
                              <p className="font-display text-sm font-bold text-warm sm:text-[15px]">
                                {usage.projectName}
                              </p>
                              <p className="mt-1 text-xs leading-relaxed text-ink-secondary sm:text-[13px]">
                                {usage.context}
                              </p>
                            </div>
                            <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-warm transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </button>
                        ))}
                      </div>
                    </>
                  ) : (
                    <>
                      <p className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-warm">
                        <Sparkles className="h-3.5 w-3.5" />
                        Highlights
                      </p>
                      <div className="space-y-2.5">
                        {activeSkill.highlights.map((item) => (
                          <div
                            key={item}
                            className="rounded-xl border border-warm/25 bg-warm/[0.07] px-4 py-3 text-sm leading-relaxed text-ink-primary/90"
                          >
                            {item}
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
