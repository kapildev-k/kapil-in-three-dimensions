import { createFileRoute } from "@tanstack/react-router";
import { ScrollProgress } from "@/components/site/ScrollProgress";
import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Journey } from "@/components/sections/Journey";
import { Approach } from "@/components/sections/Approach";
import { Contact } from "@/components/sections/Contact";
import { Results } from "@/components/sections/Results";
import { BootLoader } from "@/components/site/BootLoader";
import { ScrollStory } from "@/components/site/ScrollStory";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kapildev K — Software Engineer | Cloud Security | Backend Engineering" },
      {
        name: "description",
        content:
          "Portfolio of Kapildev K: cloud security, endpoint compliance, monitoring intelligence and backend systems, with real project architecture and engineering case studies.",
      },
      {
        property: "og:title",
        content: "Kapildev K — Software Engineer | Cloud Security | Backend Engineering",
      },
      {
        property: "og:description",
        content:
          "Portfolio of Kapildev K: cloud security, endpoint compliance, monitoring intelligence and backend systems, with real project architecture and engineering case studies.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://kapildev-portfolio.lovable.app/" },
      {
        property: "og:image",
        content: "https://kapildev-portfolio.lovable.app/og-kapildev.png",
      },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Portrait of Kapildev K" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:image",
        content: "https://kapildev-portfolio.lovable.app/og-kapildev.png",
      },
    ],
    links: [{ rel: "canonical", href: "https://kapildev-portfolio.lovable.app/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative">
      <ScrollStory>
        <BootLoader />
        <ScrollProgress />
        <Navbar />
        <Hero />
        <div className="content-scrim">
          <About />
          <Results />
          <Skills />
          <Projects />
          <Journey />
          <Approach />
          <Contact />
        </div>
      </ScrollStory>
    </main>
  );
}
