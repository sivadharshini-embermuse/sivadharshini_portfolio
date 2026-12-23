import { ArrowDownRight, Loader2, Send } from 'lucide-react';
import { useState } from 'react';
import { useSystem } from '../../context/SystemContext';
import { playRequestLaunch } from '../../services/sound';
import type { ProfileData } from '../../types/portfolio';
import { MagneticButton } from '../ui/MagneticButton';

interface BrowserHeroProps {
  profile: ProfileData;
  onSendRequest: () => Promise<unknown>;
  isFallbackView?: boolean;
}

export function BrowserHero({
  profile,
  onSendRequest,
  isFallbackView = false,
}: BrowserHeroProps) {
  const { requestLaunched, launchRequest, scrollToLayer } = useSystem();
  const [sending, setSending] = useState(false);

  const handleLaunch = async () => {
    if (sending) return;
    setSending(true);
    playRequestLaunch();
    launchRequest();
    try {
      await onSendRequest();
    } finally {
      setSending(false);
    }
    window.setTimeout(() => {
      scrollToLayer('frontend');
    }, 650);
  };

  return (
    <section
      id="layer-browser"
      aria-label="Browser layer hero"
      className="relative flex min-h-screen w-full flex-col justify-between px-6 pb-10 pt-28 sm:px-12 sm:pb-14 lg:px-16"
    >
      {/* Top-left editorial technical eyebrow */}
      <div className="flex flex-col gap-3 md:max-w-xl">
        <div className="inline-flex w-fit items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-ink-secondary backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-electric shadow-[0_0_8px_#2EE6FF]" />
          <span>{profile.heroMeta.requestMethod}</span>
          <span className="text-electric">{profile.heroMeta.requestPath}</span>
        </div>

        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
          {profile.role}
        </p>
      </div>

      {/* Fallback headline only when WebGL is disabled/unavailable.
          In 3D mode, ONLY the razor-sharp particle sculpture renders — zero duplicate text! */}
      {isFallbackView ? (
        <div className="my-auto max-w-5xl py-10">
          <h1 className="whitespace-nowrap font-display text-[clamp(1.65rem,5.4vw,4.6rem)] font-bold leading-[1.02] tracking-[-0.025em] text-ink-primary text-glow-electric">
            {profile.displayName}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
            {profile.tagline}
          </p>
        </div>
      ) : (
        <h1 className="sr-only">
          {profile.name} — {profile.role}
        </h1>
      )}

      {/* Bottom asymmetric bar: concise tagline left, glowing Send Request CTA right */}
      <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
        <div className="max-w-lg space-y-3">
          {!isFallbackView && (
            <p className="text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
              {profile.tagline}
            </p>
          )}
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
            <span className="inline-block h-px w-8 bg-electric/45" aria-hidden="true" />
            <span>
              {requestLaunched
                ? 'Packet dispatched — scroll to follow the request'
                : 'Press send to trace a live HTTP request'}
            </span>
          </div>
        </div>

        <div className="flex flex-col items-start gap-3 sm:items-end">
          <MagneticButton
            type="button"
            onClick={handleLaunch}
            disabled={sending}
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-electric/55 bg-electric/[0.12] px-7 py-4 font-mono text-xs font-medium uppercase tracking-[0.14em] text-ink-primary shadow-electric backdrop-blur-xl transition-all duration-300 hover:border-electric hover:bg-electric/[0.22] disabled:opacity-70"
          >
            <span
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(46,230,255,0.3),transparent_70%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              aria-hidden="true"
            />
            <span className="relative flex h-2 w-2 rounded-full bg-electric shadow-[0_0_12px_#2EE6FF]" />
            <span className="relative">
              {sending ? 'Dispatching...' : 'Send Request'}
            </span>
            {sending ? (
              <Loader2 className="relative h-4 w-4 animate-spin text-electric" />
            ) : (
              <Send className="relative h-3.5 w-3.5 text-electric transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            )}
          </MagneticButton>

          <button
            type="button"
            onClick={() => scrollToLayer('frontend')}
            className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted transition-colors hover:text-ink-primary"
          >
            <span>or scroll manually</span>
            <ArrowDownRight className="h-3.5 w-3.5 text-warm" />
          </button>
        </div>
      </div>
    </section>
  );
}
