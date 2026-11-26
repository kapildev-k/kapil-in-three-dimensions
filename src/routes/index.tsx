import { createFileRoute } from "@tanstack/react-router";
import { AmbientParticles } from "@/components/site/AmbientParticles";
import { BootLoader } from "@/components/site/BootLoader";
import { CustomCursor } from "@/components/site/CustomCursor";
import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Journey } from "@/components/sections/Journey";
import { Approach } from "@/components/sections/Approach";
import { Contact } from "@/components/sections/Contact";
import { Results } from "@/components/sections/Results";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kapildev K — Software Engineer | Cloud Security & Monitoring" },
      {
        name: "description",
        content:
          "Portfolio of Kapildev K: cloud security, endpoint compliance, monitoring intelligence and backend systems, engineered in three dimensions.",
      },
      { property: "og:title", content: "Kapildev K — Software Engineer | Cloud Security & Monitoring" },
      {
        property: "og:description",
        content:
          "Portfolio of Kapildev K: cloud security, endpoint compliance, monitoring intelligence and backend systems, engineered in three dimensions.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative">
      <BootLoader />
      <CustomCursor />
      <AmbientParticles />
      <Navbar />
      <Hero />
      <About />
      <Results />
      <Skills />
      <Projects />
      <Journey />
      <Approach />
      <Contact />
    </main>
  );
}
