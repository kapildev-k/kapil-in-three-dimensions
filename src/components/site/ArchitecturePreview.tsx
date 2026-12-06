import { useId } from "react";
import type { CaseStudy } from "@/content/case-studies";
import { cn } from "@/lib/utils";

const TONE: Record<string, string> = {
  source: "var(--cyan)",
  process: "var(--primary)",
  storage: "var(--violet)",
  output: "var(--success)",
  security: "var(--success)",
  external: "var(--muted-foreground)",
};

/** Static 2D preview of a case study's real architecture nodes and edges. */
export function ArchitecturePreview({
  study,
  className,
  labels = true,
}: {
  study: CaseStudy;
  className?: string;
  labels?: boolean;
}) {
  const gridId = useId().replace(/:/g, "");
  const xs = study.architectureNodes.map((n) => n.x),
    ys = study.architectureNodes.map((n) => n.y);
  const minX = Math.min(...xs),
    maxX = Math.max(...xs),
    minY = Math.min(...ys),
    maxY = Math.max(...ys);
  const W = 400,
    H = 220,
    pad = 34;
  const px = (x: number) => pad + ((x - minX) / Math.max(1, maxX - minX)) * (W - pad * 2);
  const py = (y: number) => pad + ((y - minY) / Math.max(1, maxY - minY)) * (H - pad * 2);
  const byId = new Map(study.architectureNodes.map((n) => [n.id, n]));
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={cn("h-full w-full", className)}
      role="img"
      aria-label={`${study.title} architecture overview`}
    >
      <defs>
        <pattern id={gridId} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="var(--border)" strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width={W} height={H} fill={`url(#${gridId})`} opacity="0.6" />
      {study.architectureEdges.map((e, i) => {
        const a = byId.get(e.from),
          b = byId.get(e.to);
        if (!a || !b) return null;
        return (
          <line
            key={i}
            x1={px(a.x)}
            y1={py(a.y)}
            x2={px(b.x)}
            y2={py(b.y)}
            stroke="var(--cyan)"
            strokeOpacity="0.45"
            strokeWidth="1"
            strokeDasharray="3 3"
            className="arch-flow"
          />
        );
      })}
      {study.architectureNodes.map((n) => (
        <g key={n.id} transform={`translate(${px(n.x)} ${py(n.y)})`}>
          <circle r="9" fill="var(--background)" stroke={TONE[n.type]} strokeWidth="1.4" />
          <circle r="3" fill={TONE[n.type]} />
          {labels && (
            <text
              y="21"
              textAnchor="middle"
              fontSize="8.5"
              fill="var(--muted-foreground)"
              fontFamily="var(--font-mono)"
            >
              {n.label.length > 18 ? `${n.label.slice(0, 17)}…` : n.label}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}
