import { about, profile } from "@/content/portfolio";
import { SceneMount } from "@/components/site/SceneMount";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { trackSpotlight } from "@/components/site/spotlight";
import { AboutSculpture } from "@/components/three/lazy";

export function About() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-6 py-28 md:py-36">
      <SectionHeading
        index="01"
        label="About"
        title={about.heading}
        intro={profile.story}
      />

      <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
        <div>
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 0.12}>
              <p className="mb-6 text-lg leading-relaxed text-muted-foreground">{p}</p>
            </Reveal>
          ))}
          <Reveal delay={0.25}>
            <div className="mt-8 flex flex-wrap gap-2.5">
              {about.highlights.map((h) => (
                <span
                  key={h}
                  onPointerMove={trackSpotlight}
                  className="glass hover-light rounded-full px-4 py-2 font-mono text-xs tracking-wide text-foreground"
                >
                  {h}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="relative">
          <SceneMount
            label="Layered geometric sculpture: glass dodecahedron, wireframe octahedron and a metallic torus knot"
            className="aspect-square"
          >
            <AboutSculpture />
          </SceneMount>
        </Reveal>
      </div>
    </section>
  );
}
