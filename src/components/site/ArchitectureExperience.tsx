import { ClientOnly } from "@tanstack/react-router";
import { Suspense, useEffect, useState } from "react";
import { Boxes, ListTree, RotateCcw } from "lucide-react";
import type { CaseStudy } from "@/content/case-studies";
import { architectureLayers } from "@/content/architecture-flow";
import { ArchitectureFlow } from "@/components/three/lazy";
import { ArchitectureDiagram } from "@/components/site/ArchitectureDiagram";
import { ArchitecturePreview } from "@/components/site/ArchitecturePreview";
import { SceneBoundary } from "@/components/site/SceneBoundary";
import { Button } from "@/components/ui/button";

export function ArchitectureExperience({ study }: { study: CaseStudy }) {
  const [enhanced, setEnhanced] = useState(false);
  const [mode, setMode] = useState<"3d" | "2d">("3d");
  const [replayKey, setReplayKey] = useState(0);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      const enabled = desktop.matches && !reduced.matches;
      setEnhanced(enabled);
      if (!enabled) setMode("2d");
    };
    update();
    desktop.addEventListener("change", update);
    reduced.addEventListener("change", update);
    return () => {
      desktop.removeEventListener("change", update);
      reduced.removeEventListener("change", update);
    };
  }, []);

  if (!enhanced) return <ArchitectureDiagram study={study} />;

  return (
    <div className="mt-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <ol className="flex flex-wrap gap-x-4 gap-y-2" aria-label="Architecture layers">
          {architectureLayers.map((layer, index) => (
            <li key={layer} className="font-mono text-[11px] text-muted-foreground">
              <span className="text-cyan">0{index + 1}</span> {layer}
            </li>
          ))}
        </ol>
        <div className="flex gap-2">
          {mode === "3d" && (
            <Button variant="outline" size="sm" onClick={() => setReplayKey((key) => key + 1)}>
              <RotateCcw /> Replay flow
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setMode((value) => (value === "3d" ? "2d" : "3d"))}
          >
            {mode === "3d" ? <ListTree /> : <Boxes />}
            {mode === "3d" ? "2D diagram" : "3D view"}
          </Button>
        </div>
      </div>

      {mode === "3d" ? (
        <SceneBoundary fallback={<ArchitectureDiagram study={study} />}>
          <div
            data-scene
            data-replay-key={replayKey}
            role="img"
            aria-label={`${study.shortTitle} layered architecture with animated data flow`}
            className="relative mt-4 h-[520px] min-h-[420px] overflow-hidden rounded-lg border border-border bg-surface/40 md:h-[560px]"
          >
            <ClientOnly fallback={<ArchitecturePreview study={study} />}>
              <Suspense fallback={<ArchitecturePreview study={study} />}>
                <ArchitectureFlow study={study} replayKey={replayKey} />
              </Suspense>
            </ClientOnly>
            <p className="pointer-events-none absolute bottom-3 left-3 rounded-md border border-border bg-background/90 px-3 py-2 font-mono text-[10px] text-muted-foreground">
              Drag to rotate · Click a node to trace
            </p>
          </div>
        </SceneBoundary>
      ) : (
        <ArchitectureDiagram study={study} />
      )}
    </div>
  );
}
