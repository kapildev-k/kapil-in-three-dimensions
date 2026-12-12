import { ClientOnly } from "@tanstack/react-router";
import {
  Component,
  Suspense,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { PortfolioNetwork } from "@/components/three/lazy";
import { NetworkCanvas } from "@/components/site/NetworkCanvas";
import type { StoryStage } from "@/content/scene";
import { cn } from "@/lib/utils";

export function NetworkExperience({
  stage = "hero",
  className,
}: {
  stage?: StoryStage;
  className?: string;
}) {
  const [enhanced, setEnhanced] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnhanced(desktop.matches && !reduced.matches);
    update();
    desktop.addEventListener("change", update);
    reduced.addEventListener("change", update);
    return () => {
      desktop.removeEventListener("change", update);
      reduced.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    const update = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);

  return (
    <div
      data-scene
      role="img"
      aria-label="Interactive network of cloud, security, backend, frontend and observability technologies"
      className={cn("overflow-hidden", className)}
    >
      {!enhanced && <NetworkCanvas className="h-full w-full" density={32} />}
      {enhanced && (
        <SceneBoundary fallback={<NetworkCanvas className="h-full w-full" density={32} />}>
          <ClientOnly fallback={<NetworkCanvas className="h-full w-full" density={32} />}>
            <Suspense fallback={<NetworkCanvas className="h-full w-full" density={32} />}>
              <div className={cn("absolute inset-0", hidden && "invisible")}>
                <PortfolioNetwork stage={stage} paused={hidden} />
              </div>
            </Suspense>
          </ClientOnly>
        </SceneBoundary>
      )}
    </div>
  );
}

class SceneBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  override state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  override render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
