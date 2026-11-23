import { timeline } from "@/content/portfolio";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { trackSpotlight } from "@/components/site/spotlight";

export function Journey() {
  return (
    <section id="journey" className="relative mx-auto max-w-6xl px-6 py-28 md:py-36">
      <SectionHeading
        index="04"
        label="Journey"
        title="From mechanisms to machines that watch themselves"
      />

      <div className="relative mx-auto max-w-3xl">
        <div className="hairline absolute bottom-4 left-[7px] top-4 w-px md:left-1/2" aria-hidden />
        {timeline.map((entry, i) => (
          <Reveal key={entry.phase} delay={i * 0.1} className="relative mb-12 last:mb-0">
            <div
              className={
                i % 2 === 0
                  ? "md:mr-auto md:w-[calc(50%-2.5rem)] md:pr-0"
                  : "md:ml-auto md:w-[calc(50%-2.5rem)] md:pl-0"
              }
            >
              <span
                aria-hidden
                className="absolute left-0 top-2 h-4 w-4 rounded-full border-2 border-cyan bg-background shadow-glow md:left-auto md:top-2 md:-translate-x-1/2"
                style={i % 2 === 0 ? { right: "-2.5rem", left: "auto" } : { left: "-2.5rem" }}
              />
              <article
                onPointerMove={trackSpotlight}
                className="glass hover-light ml-8 rounded-2xl p-6 md:ml-0"
              >
                <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="label-mono text-cyan">{entry.phase}</span>
                  {entry.period && (
                    <span className="font-mono text-[11px] tracking-wide text-muted-foreground">
                      {entry.period}
                    </span>
                  )}
                </div>
                <h3 className="text-xl font-semibold text-foreground">{entry.title}</h3>
                <p className="mt-0.5 text-sm font-medium text-violet">{entry.org}</p>
                <p className="mt-3 leading-relaxed text-muted-foreground">{entry.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {entry.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-border px-3 py-1 font-mono text-[11px] text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
