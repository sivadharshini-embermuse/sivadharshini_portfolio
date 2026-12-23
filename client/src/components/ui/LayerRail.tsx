import { LAYER_META, useSystem } from '../../context/SystemContext';
import type { LayerId } from '../../types/portfolio';

const ORDER: LayerId[] = [
  'browser',
  'frontend',
  'gateway',
  'services',
  'database',
  'response',
];

export function LayerRail() {
  const { hud, scrollToLayer } = useSystem();

  return (
    <nav
      aria-label="Request layer navigation"
      className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
    >
      {ORDER.map((id) => {
        const meta = LAYER_META[id];
        const active = hud.layer === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => scrollToLayer(id)}
            aria-current={active ? 'step' : undefined}
            className="group flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.12em]"
          >
            <span
              className="translate-x-1 text-ink-muted opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
            >
              {meta.index} {meta.label}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                active
                  ? 'h-2.5 w-2.5 bg-electric shadow-[0_0_10px_#2EE6FF]'
                  : 'h-1.5 w-1.5 bg-white/25 group-hover:bg-white/60'
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
}
