import type { ArchEdge, ArchNode } from '../../types/portfolio';

interface ArchitectureDiagramProps {
  nodes: ArchNode[];
  edges: ArchEdge[];
}

export function ArchitectureDiagram({ nodes, edges }: ArchitectureDiagramProps) {
  const nodeMap = new Map(nodes.map((node) => [node.id, node]));

  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#06080D]/90 p-4">
      <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
        <span>Animated Request Topology</span>
        <span className="inline-flex items-center gap-1.5 text-electric">
          <span className="h-1.5 w-1.5 rounded-full bg-electric shadow-[0_0_8px_#2EE6FF]" />
          LIVE FLOW
        </span>
      </div>

      <svg
        viewBox="0 0 580 270"
        className="h-auto w-full"
        role="img"
        aria-label="Animated system architecture flow diagram"
      >
        <defs>
          <filter id="glow-electric" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="glow-warm" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Subtle grid dots */}
        <pattern id="arch-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.8" fill="rgba(255,255,255,0.06)" />
        </pattern>
        <rect width="580" height="270" fill="url(#arch-grid)" rx="8" />

        {/* Edges + animated packet pulses */}
        {edges.map((edge, idx) => {
          const from = nodeMap.get(edge.from);
          const to = nodeMap.get(edge.to);
          if (!from || !to) return null;

          const pathId = `edge-path-${idx}`;
          const midX = (from.x + to.x) / 2;
          const d = `M ${from.x} ${from.y} C ${midX} ${from.y}, ${midX} ${to.y}, ${to.x} ${to.y}`;
          const stroke = idx % 2 === 0 ? '#2EE6FF' : '#FFB35C';

          return (
            <g key={`${edge.from}-${edge.to}`}>
              <path
                id={pathId}
                d={d}
                fill="none"
                stroke={stroke}
                strokeOpacity="0.28"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              <circle r="4" fill={stroke} filter={idx % 2 === 0 ? 'url(#glow-electric)' : 'url(#glow-warm)'}>
                <animateMotion dur={`${2.4 + idx * 0.45}s`} repeatCount="indefinite" path={d} />
              </circle>
              <text
                x={midX}
                y={(from.y + to.y) / 2 - 10}
                textAnchor="middle"
                fill="#748298"
                fontSize="9.5"
                fontFamily="JetBrains Mono, monospace"
              >
                {edge.label}
              </text>
            </g>
          );
        })}

        {/* Nodes */}
        {nodes.map((node) => {
          const isWarm = node.tone === 'warm';
          const stroke = isWarm ? '#FFB35C' : '#2EE6FF';
          return (
            <g key={node.id} transform={`translate(${node.x - 58}, ${node.y - 28})`}>
              <rect
                width="116"
                height="56"
                rx="10"
                fill="#0D121D"
                stroke={stroke}
                strokeOpacity="0.55"
                strokeWidth="1.25"
              />
              <circle cx="14" cy="18" r="3" fill={stroke} />
              <text
                x="24"
                y="21.5"
                fill="#F3F6FA"
                fontSize="11.5"
                fontWeight="600"
                fontFamily="DM Sans, sans-serif"
              >
                {node.label}
              </text>
              <text
                x="14"
                y="41"
                fill="#A4B0C2"
                fontSize="9.5"
                fontFamily="JetBrains Mono, monospace"
              >
                {node.sub}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
