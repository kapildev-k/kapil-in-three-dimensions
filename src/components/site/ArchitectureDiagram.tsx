import { useId, useState } from "react";
import { useSafeReducedMotion } from "@/hooks/use-safe-reduced-motion";
import { ArrowRight, Pause, Play, RotateCcw, Maximize2 } from "lucide-react";
import type { CaseStudy } from "@/content/case-studies";
import { Button } from "@/components/ui/button";

import { Dialog, DialogTrigger, DialogContent, DialogTitle } from "@/components/ui/dialog";

export function ArchitectureDiagram({ study }: { study: CaseStudy }) {
  return (
    <Dialog>
      <div className="mt-6 flex justify-end">
        <DialogTrigger asChild>
          <Button variant="outline" size="sm">
            <Maximize2 />
            Expand architecture
          </Button>
        </DialogTrigger>
      </div>
      <ArchitecturePanel study={study} />
      <DialogContent
        className="z-[70] max-h-[90svh] w-[calc(100%-2rem)] max-w-6xl overflow-y-auto p-4 sm:p-6"
        aria-describedby={undefined}
      >
        <DialogTitle>{study.shortTitle} / System architecture</DialogTitle>
        <ArchitecturePanel study={study} />
      </DialogContent>
    </Dialog>
  );
}
function ArchitecturePanel({ study }: { study: CaseStudy }) {
  const [selected, setSelected] = useState<string | null>(null);
  const [paused, setPaused] = useState(false);
  const reduced = useSafeReducedMotion();
  const prefix = useId().replace(/:/g, "");
  const nodes = study.architectureNodes;
  const maxX = Math.max(...nodes.map((n) => n.x)) + 220;
  const maxY = Math.max(...nodes.map((n) => n.y)) + 130;
  const active = nodes.find((node) => node.id === selected);
  const connected = new Set(
    study.architectureEdges
      .filter((edge) => edge.from === selected || edge.to === selected)
      .flatMap((edge) => [edge.from, edge.to]),
  );
  const inputs = study.architectureEdges
    .filter((edge) => edge.to === selected)
    .map((edge) => nodes.find((node) => node.id === edge.from)?.label)
    .filter(Boolean);
  const outputs = study.architectureEdges
    .filter((edge) => edge.from === selected)
    .map((edge) => nodes.find((node) => node.id === edge.to)?.label)
    .filter(Boolean);

  return (
    <div className="mt-3 overflow-hidden rounded-lg border border-border bg-surface/60">
      <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-3">
        <p className="label-mono text-cyan">System architecture</p>
        <div className="flex gap-1">
          <Button
            variant="ghost"
            size="icon"
            aria-label={paused ? "Resume data flow" : "Pause data flow"}
            title={paused ? "Resume data flow" : "Pause data flow"}
            onClick={() => setPaused((value) => !value)}
          >
            {paused ? <Play /> : <Pause />}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Reset architecture selection"
            title="Reset selection"
            onClick={() => setSelected(null)}
          >
            <RotateCcw />
          </Button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <div className="relative" style={{ minWidth: maxX, aspectRatio: `${maxX} / ${maxY}` }}>
          <svg
            viewBox={`0 0 ${maxX} ${maxY}`}
            className="absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <defs>
              <marker
                id={`${prefix}-arrow`}
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="5"
                markerHeight="5"
                orient="auto-start-reverse"
              >
                <path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" className="text-cyan" />
              </marker>
            </defs>
            {study.architectureEdges.map((edge, i) => {
              const from = nodes.find((node) => node.id === edge.from);
              const to = nodes.find((node) => node.id === edge.to);
              if (!from || !to) return null;
              const fromX = from.x + 66,
                fromY = from.y + 34;
              const toX = to.x + 66,
                toY = to.y + 34;
              const d = `M${fromX},${fromY} L${toX},${toY}`;
              const highlighted =
                selected === null || edge.from === selected || edge.to === selected;
              return (
                <g
                  key={`${edge.from}-${edge.to}`}
                  className={
                    highlighted ? "text-cyan opacity-80" : "text-muted-foreground opacity-15"
                  }
                >
                  <path
                    id={`${prefix}-${i}`}
                    d={d}
                    stroke="currentColor"
                    strokeWidth="1.5"
                    fill="none"
                    markerEnd={`url(#${prefix}-arrow)`}
                  />
                  {!paused && !reduced && (
                    <circle r="3" fill="currentColor">
                      <animateMotion
                        dur="3s"
                        begin={`${i * -0.4}s`}
                        repeatCount="indefinite"
                        path={d}
                      />
                    </circle>
                  )}
                  {edge.label && (
                    <text
                      x={(fromX + toX) / 2}
                      y={(fromY + toY) / 2 - 10}
                      className="fill-current font-mono text-[10px]"
                      textAnchor="middle"
                    >
                      {edge.label}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
          {nodes.map((node) => (
            <Button
              key={node.id}
              variant="outline"
              aria-pressed={selected === node.id}
              onClick={() => setSelected(selected === node.id ? null : node.id)}
              className={`absolute h-[68px] w-[132px] flex-col gap-1 whitespace-normal px-3 text-center text-[11px] leading-snug transition-opacity ${selected && !connected.has(node.id) && selected !== node.id ? "opacity-40" : "opacity-100"} ${selected === node.id ? "border-cyan bg-accent text-cyan" : "bg-background text-foreground"}`}
              style={{ left: `${(node.x / maxX) * 100}%`, top: `${(node.y / maxY) * 100}%` }}
            >
              <span className="font-mono text-[9px] uppercase text-muted-foreground">
                {node.type}
              </span>
              {node.label}
            </Button>
          ))}
        </div>
      </div>
      {active && (
        <div className="border-t border-border px-5 py-5" aria-live="polite">
          <p className="font-medium text-cyan">{active.label}</p>
          <div className="mt-3 flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted-foreground">
            {inputs.length > 0 && (
              <p>
                <span className="text-foreground">Receives: </span>
                {inputs.join(", ")}
              </p>
            )}
            {outputs.length > 0 && (
              <p className="flex items-start gap-2">
                <ArrowRight className="mt-0.5 size-4 shrink-0" />
                <span>
                  <span className="text-foreground">Sends to: </span>
                  {outputs.join(", ")}
                </span>
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
