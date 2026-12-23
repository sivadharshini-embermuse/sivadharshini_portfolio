import { ArrowUpRight, Camera } from 'lucide-react';
import { useState } from 'react';
import { useSystem } from '../../context/SystemContext';
import type { IntroPanel, ProfileData } from '../../types/portfolio';

function PortraitFrame({ profile }: { profile: ProfileData }) {
  const hasPhoto = Boolean(profile.photoUrl);

  return (
    <aside
      aria-label={`Portrait of ${profile.name}`}
      className="glass-panel group relative overflow-hidden rounded-2xl p-3 md:col-span-4 md:row-span-2"
    >
      {/* Optical corner ticks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-3 top-3 z-20 h-4 w-4 border-l-2 border-t-2 border-electric/70"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-3 top-3 z-20 h-4 w-4 border-r-2 border-t-2 border-warm/70"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 left-3 z-20 h-4 w-4 border-b-2 border-l-2 border-warm/70"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 right-3 z-20 h-4 w-4 border-b-2 border-r-2 border-electric/70"
      />

      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#0A0E17]">
        {hasPhoto ? (
          <>
            <img
              src={profile.photoUrl}
              alt={profile.name}
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void/90 via-void/20 to-transparent"
            />
          </>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-6 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-electric/35 bg-electric/10 text-electric">
              <Camera className="h-6 w-6" />
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-primary">
              Portrait Slot Ready
            </p>
            <p className="max-w-[22ch] text-xs leading-relaxed text-ink-muted">
              Save your photo as{' '}
              <span className="font-mono text-electric">client/public/profile.jpeg</span>
            </p>
          </div>
        )}

        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.12em]">
          <span className="text-ink-primary drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)]">{profile.name}</span>
          <span className="text-electric drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)]">{profile.location}</span>
        </div>
      </div>
    </aside>
  );
}

function FloatingPanel({
  panel,
  offsetClass,
}: {
  panel: IntroPanel;
  offsetClass: string;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const isWarm = panel.accent === 'warm';

  const onMove = (event: React.MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 7, ry: px * 9 });
  };

  const onLeave = () => setTilt({ rx: 0, ry: 0 });

  return (
    <article
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{
        transform: `perspective(1100px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
        transition:
          tilt.rx === 0 && tilt.ry === 0
            ? 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)'
            : 'transform 120ms ease-out',
      }}
      className={`glass-panel group relative overflow-hidden rounded-2xl p-6 sm:p-8 ${
        isWarm ? 'hover:border-warm/40' : 'hover:border-electric/40'
      } transition-colors duration-300 ${offsetClass}`}
    >
      {/* Subtle inner glow edge */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100 ${
          isWarm ? 'bg-warm/20' : 'bg-electric/20'
        }`}
      />

      <div className="relative flex items-center justify-between gap-4 border-b border-white/[0.06] pb-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
          <span className={isWarm ? 'text-warm' : 'text-electric'}>{panel.index}</span>
          {' / '}
          {panel.label}
        </span>
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            isWarm
              ? 'bg-warm shadow-[0_0_8px_#FFB35C]'
              : 'bg-electric shadow-[0_0_8px_#2EE6FF]'
          }`}
          aria-hidden="true"
        />
      </div>

      <h3 className="relative mt-5 font-display text-xl font-bold leading-snug tracking-[-0.02em] text-ink-primary sm:text-2xl">
        {panel.title}
      </h3>
      <p className="relative mt-3 max-w-[54ch] text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
        {panel.body}
      </p>

      {panel.highlights && panel.highlights.length > 0 && (
        <ul className="relative mt-5 space-y-2 border-t border-white/[0.06] pt-4">
          {panel.highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 font-mono text-[11px] leading-relaxed text-ink-secondary"
            >
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-electric" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

export function FrontendPanels({ profile }: { profile: ProfileData }) {
  const { scrollToLayer } = useSystem();
  const offsets = [
    'md:col-span-8 md:translate-y-0',
    'md:col-span-8 md:translate-y-0',
    'md:col-span-12 md:translate-y-2',
  ];

  return (
    <section
      id="layer-frontend"
      aria-labelledby="heading-frontend"
      className="relative flex min-h-screen w-full flex-col justify-center px-6 py-28 sm:px-12 lg:px-16"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-electric">
              02 / Frontend Layer
            </p>
            <h2
              id="heading-frontend"
              className="mt-3 font-display text-[clamp(2.2rem,5vw,4.25rem)] font-bold leading-[1.02] tracking-[-0.035em] text-ink-primary"
            >
              Interface & Craft
            </h2>
          </div>

          <div className="flex flex-col items-start gap-2 md:items-end">
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted">
              {profile.location}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-warm/25 bg-warm/10 px-3 py-1 font-mono text-[11px] text-warm">
              <span className="h-1.5 w-1.5 rounded-full bg-warm" aria-hidden="true" />
              {profile.availability}
            </span>
          </div>
        </div>

        {/* Asymmetric editorial layout: portrait frame + floating depth panels */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-7">
          <PortraitFrame profile={profile} />
          {profile.introPanels.map((panel, idx) => (
            <FloatingPanel
              key={panel.id}
              panel={panel}
              offsetClass={offsets[idx % offsets.length]}
            />
          ))}
        </div>

        <div className="mt-16 flex justify-end md:mt-20">
          <button
            type="button"
            onClick={() => scrollToLayer('gateway')}
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-ink-secondary transition-colors hover:text-electric"
          >
            <span>Continue to API Gateway</span>
            <ArrowUpRight className="h-4 w-4 text-electric" />
          </button>
        </div>
      </div>
    </section>
  );
}
