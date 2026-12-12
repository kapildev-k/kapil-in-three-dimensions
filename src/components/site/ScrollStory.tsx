import { useEffect, useState, type ReactNode } from "react";
import { NetworkExperience } from "@/components/site/NetworkExperience";
import type { StoryStage } from "@/content/scene";

const sections: StoryStage[] = [
  "hero",
  "about",
  "skills",
  "work",
  "journey",
  "approach",
  "contact",
];

/** One persistent scene; GSAP only changes the stage at section boundaries. */
export function ScrollStory({ children }: { children: ReactNode }) {
  const [stage, setStage] = useState<StoryStage>("hero");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let disposed = false;
    let cleanup: (() => void) | undefined;

    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ gsap }, { ScrollTrigger }]) => {
        if (disposed) return;
        gsap.registerPlugin(ScrollTrigger);
        const triggers = sections.flatMap((id) => {
          const trigger = id === "hero" ? document.querySelector(".hero-stage") : document.getElementById(id);
          if (!trigger) return [];
          return [
            ScrollTrigger.create({
              trigger,
              start: "top 55%",
              end: "bottom 45%",
              onEnter: () => setStage(id),
              onEnterBack: () => setStage(id),
            }),
          ];
        });
        cleanup = () => triggers.forEach((trigger) => trigger.kill());
      },
    );

    return () => {
      disposed = true;
      cleanup?.();
    };
  }, []);

  return (
    <div className="relative" data-story-stage={stage}>
      <NetworkExperience
        stage={stage}
        className="fixed inset-0 z-0 h-full w-full opacity-60"
      />
      <div className="story-scene-veil pointer-events-none fixed inset-0 z-[1]" aria-hidden />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
