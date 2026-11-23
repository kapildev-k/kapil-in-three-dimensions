import { Activity, Box, Layers, Orbit } from "lucide-react";
import { approach } from "@/content/portfolio";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { trackSpotlight } from "@/components/site/spotlight";

const ICONS = {
  cube: Box,
  layers: Layers,
  rings: Orbit,
  pulse: Activity,
} as const;

export function Approach() {
  return (
    <section id="approach" className="relative mx-auto max-w-6xl px-6 py-28 md:py-36">
      <SectionHeading
        index="05"
        label="Approach"
        title="How I engineer"
        intro="A four-step loop that turns ambiguous infrastructure problems into running, observable systems."
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {approach.map((step, i) => {
          const Icon = ICONS[step.icon];
          return (
            <Reveal key={step.step} delay={i * 0.1}>
              <article
                onPointerMove={trackSpotlight}
                className="glass hover-light group relative h-full overflow-hidden rounded-2xl p-7"
              >
                <span className="label-mono text-muted-foreground">{step.step}</span>
                <div className="float-y my-6 inline-flex rounded-xl border border-border bg-surface p-3.5 text-cyan transition-colors group-hover:text-violet">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
