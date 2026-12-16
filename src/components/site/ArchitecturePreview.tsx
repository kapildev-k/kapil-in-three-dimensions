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

function splitLabel(label: string): [string] | [string, string] {
  if (label.length <= 14 || !label.includes(" ")) return [label];
  const words = label.split(" ");
  let splitAt = 1;
  let bestScore = Number.POSITIVE_INFINITY;
  for (let index = 1; index < words.length; index++) {
    const first = words.slice(0, index).join(" ");
    const second = words.slice(index).join(" ");
    const score = Math.max(first.length, second.length) * 2 + Math.abs(first.length - second.length);
    if (score < bestScore) {
      bestScore = score;
      splitAt = index;
    }
  }
  return [words.slice(0, splitAt).join(" "), words.slice(splitAt).join(" ")];
}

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
    pad = 56;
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
      {study.architectureNodes.map((n) => {
        const lines = splitLabel(n.label);
        return (
          <g key={n.id} transform={`translate(${px(n.x)} ${py(n.y)})`}>
            <circle r="9" fill="var(--background)" stroke={TONE[n.type]} strokeWidth="1.4" />
            <circle r="3" fill={TONE[n.type]} />
            {labels && (
              <text
                y={lines.length > 1 ? 18 : 21}
                textAnchor="middle"
                fontSize="9"
                fill="var(--foreground)"
                fontFamily="var(--font-mono)"
                stroke="var(--background)"
                strokeWidth="2.5"
                paintOrder="stroke"
              >
                {lines.map((line, index) => (
                  <tspan key={`${line}-${index}`} x="0" dy={index === 0 ? 0 : 11}>
                    {line}
                  </tspan>
                ))}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
