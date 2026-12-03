# Cinematic engineering portfolio redesign

## Audit findings
- Hero uses a large rotating 3D core that crosses the headline; brief asks for a 2D network topology instead.
- Title, headline, intro and CTAs differ from the new positioning.
- Results: all 6 figures trace to case-study outcomes or the confirmed AquaSub role; each will show its source project.
- Skills: OpenTelemetry, Prometheus, Redis, ECS, TypeScript, Tailwind are not in project write-ups (awaiting your answer). Go and SRE stay out.
- Journey lacks the Research Intern period and the promotion.
- Project pages miss objectives, trade-offs, security/reliability, and "what I learned" sections; no screenshots exist, so none will be faked.
- Known bugs: navigation error opening a project, mobile horizontal overflow.

## Changes
1. Hero: new title, headline, description, three CTAs (Explore work, Download Resume, Get In Touch), real photo, lightweight 2D animated network canvas behind a readable text column, staggered reveals, reduced-motion respected.
2. Replace homepage 3D scenes with 2D architecture previews on project cards (status, dates, tech, View Case Study). Removes the navigation error and heavy loading.
3. Impact section: keep verified metrics with label, explanation, project and source.
4. Skills: compact grouped competencies (Backend, Cloud, Security, AI, Observability, Frontend).
5. Journey: Mechanical Engineering → AquaSub R&D/QC → Research Intern (Feb–Oct 2025) → Junior Software Engineer (promoted, Nov 2025 – Present).
6. Case study pages: 14-part structure, filled only from existing data; sections without data are omitted, not invented.
7. Scroll progress bar, resume always in nav (mobile menu too), no horizontal overflow, SEO meta.

## Technical details
- New `NetworkCanvas` (2D canvas, rAF, paused offscreen/reduced motion); drop three.js scenes from homepage and project pages.
- Font switch to Inter + JetBrains Mono; keep existing tokens.
- Keep `case-studies.ts` data intact; extend `portfolio.ts` adapters only.
- Update tests for timeline entries and results.
