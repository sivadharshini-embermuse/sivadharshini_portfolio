export function AmbientBackdrop2D({ progress }: { progress: number }) {
  const glowY = 12 + progress * 72;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-void"
    >
      <div
        className="absolute left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px] transition-[top] duration-300"
        style={{
          top: `${glowY}%`,
          background:
            'radial-gradient(circle, rgba(46,230,255,0.16) 0%, rgba(255,179,92,0.06) 45%, transparent 72%)',
        }}
      />
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage: 'radial-gradient(circle at 50% 45%, black, transparent 78%)',
        }}
      />
      {/* Vertical request trace line */}
      <div className="absolute bottom-0 left-5 top-0 w-px bg-white/[0.06] md:left-8">
        <div
          className="w-full bg-gradient-to-b from-electric via-electric to-warm transition-[height] duration-150"
          style={{ height: `${Math.max(4, Math.round(progress * 100))}%` }}
        />
      </div>
    </div>
  );
}
