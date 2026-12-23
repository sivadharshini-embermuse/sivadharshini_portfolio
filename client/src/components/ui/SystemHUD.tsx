import { Briefcase, Terminal, Volume2, VolumeX } from 'lucide-react';
import { LAYER_META, useSystem } from '../../context/SystemContext';
import { playPulseTone } from '../../services/sound';

export function SystemHUD() {
  const {
    hud,
    recruiterMode,
    toggleRecruiterMode,
    terminalOpen,
    toggleTerminal,
    soundOn,
    toggleSound,
  } = useSystem();

  const meta = LAYER_META[hud.layer];
  const isWarm = hud.source === 'cache' || hud.source === 'fallback';
  const statusColor = isWarm
    ? 'text-warm border-warm/35 bg-warm/10'
    : hud.statusCode && hud.statusCode >= 400
      ? 'text-signal-error border-signal-error/35 bg-signal-error/10'
      : 'text-electric border-electric/35 bg-electric/10';

  const statusDot = isWarm
    ? 'bg-warm shadow-[0_0_8px_#FFB35C]'
    : hud.statusCode
      ? 'bg-electric shadow-[0_0_8px_#2EE6FF]'
      : 'bg-ink-muted';

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-start justify-between p-4 sm:p-6">
      {/* Telemetry Pill */}
      <div
        role="status"
        aria-live="polite"
        className="pointer-events-auto glass-panel flex items-center gap-3 rounded-full px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.08em]"
      >
        <span className={`h-2 w-2 rounded-full ${statusDot}`} aria-hidden="true" />
        <span className="text-ink-primary">
          <span className="text-ink-muted">{meta.index}/</span>
          {meta.label}
        </span>
        <span className="hidden h-3 w-px bg-white/10 sm:inline-block" aria-hidden="true" />
        <span className={`hidden rounded-full border px-2 py-0.5 sm:inline-flex ${statusColor}`}>
          {hud.statusCode ? `${hud.statusCode} ${hud.statusText}` : hud.statusText}
        </span>
        {hud.latencyMs !== null && (
          <span className="hidden text-ink-secondary md:inline-block">
            {hud.latencyMs}ms
          </span>
        )}
      </div>

      {/* Controls */}
      <nav aria-label="System controls" className="pointer-events-auto flex items-center gap-2">
        <button
          type="button"
          onClick={() => {
            toggleSound();
            if (!soundOn) {
              window.setTimeout(() => playPulseTone(640, 0.08), 40);
            }
          }}
          aria-pressed={soundOn}
          aria-label={soundOn ? 'Mute sound effects' : 'Enable sound effects'}
          title={soundOn ? 'Sound ON' : 'Sound OFF (default)'}
          className={`glass-panel flex h-9 w-9 items-center justify-center rounded-full transition-colors duration-200 ${
            soundOn
              ? 'border-electric/45 text-electric'
              : 'text-ink-secondary hover:border-white/20 hover:text-ink-primary'
          }`}
        >
          {soundOn ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
        </button>

        <button
          type="button"
          onClick={toggleTerminal}
          aria-expanded={terminalOpen}
          aria-label="Toggle hidden terminal (~)"
          title="Open terminal (~)"
          className={`glass-panel flex h-9 items-center gap-1.5 rounded-full px-3 font-mono text-[11px] uppercase tracking-[0.06em] transition-colors duration-200 ${
            terminalOpen
              ? 'border-electric/50 text-electric'
              : 'text-ink-secondary hover:border-white/20 hover:text-ink-primary'
          }`}
        >
          <Terminal className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">~</span>
        </button>

        <button
          type="button"
          onClick={toggleRecruiterMode}
          aria-pressed={recruiterMode}
          className={`group flex h-10 items-center gap-2 rounded-full border px-4 font-mono text-[11px] font-bold uppercase tracking-[0.09em] transition-all duration-200 hover:-translate-y-0.5 ${
            recruiterMode
              ? 'border-electric bg-electric text-void shadow-[0_0_28px_-4px_rgba(46,230,255,0.75)] hover:shadow-[0_0_34px_-2px_rgba(46,230,255,0.9)]'
              : 'border-warm bg-warm text-void shadow-[0_0_28px_-4px_rgba(255,179,92,0.75)] hover:shadow-[0_0_36px_-2px_rgba(255,179,92,0.95)]'
          }`}
        >
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-void/80 animate-pulse"
          />
          <Briefcase className="h-3.5 w-3.5 stroke-[2.4]" />
          <span>{recruiterMode ? '3D Journey' : 'Recruiter Mode'}</span>
        </button>
      </nav>
    </header>
  );
}
