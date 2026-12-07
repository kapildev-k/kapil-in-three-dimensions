import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { results } from "@/content/portfolio";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";

export function Results() {
  return (
    <section id="results" className="relative border-y border-border bg-surface/40">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-28">
        <SectionHeading
          index="Impact"
          label="Engineering outcomes"
          title="Beyond the implementation"
          intro="Every figure is owner-confirmed, with its source project or work history shown alongside it."
        />
        <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((result, i) => (
            <Reveal key={result.id} delay={(i % 3) * 0.06}>
              <article className="border-t border-border pt-6">
                <p
                  className={`font-mono text-4xl font-medium ${i % 3 === 0 ? "text-cyan" : i % 3 === 1 ? "text-violet" : "text-success"}`}
                >
                  {result.metric}
                </p>
                <h3 className="mt-4 text-lg font-semibold">{result.label}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {result.detail}
                </p>
                <p className="mt-3 font-mono text-[10px] leading-relaxed text-muted-foreground">
                  Source:{" "}
                  {result.id === "endpoints" || result.id === "quality"
                    ? "Owner-confirmed deployment / work history"
                    : "Owner-supplied project outcomes"}
                </p>
                {result.slug ? (
                  <Link
                    to="/work/$slug"
                    params={{ slug: result.slug }}
                    className="mt-5 inline-flex items-center gap-2 text-xs text-cyan"
                  >
                    {result.project}
                    <ArrowUpRight className="size-3.5" />
                  </Link>
                ) : (
                  <p className="mt-5 text-xs text-muted-foreground">{result.project}</p>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
