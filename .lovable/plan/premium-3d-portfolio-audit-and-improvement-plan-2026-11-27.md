# Premium 3D Portfolio — Audit and Improvement Plan

## Audit findings

The portfolio should be refined, not rebuilt. The current project uses **TanStack Start, React 19, Tailwind v4 and React Three Fiber**, rather than the Next.js structure named in the brief. Keep its working framework and URLs.

### Already in place
- The exact requested headline, infrastructure core, orbital rings, network nodes, cloud/database/security symbols, data streams and pointer interaction.
- Seven project-specific scenes and seven detailed case studies, sourced from the supplied portfolio.
- Mechanical-to-software journey, confirmed employment and approved results.
- Five selectable capability categories, four engineering approach stages, interactive architecture diagrams, contact links, resume, page metadata and a custom 404.
- Dynamic scene imports and near-viewport mounting.

### Confirmed problems
- **Navigation reliability:** opening CAPE from the homepage reproduced a `removeChild` error on both desktop and mobile. Case-study content opened, but the transition generated an exception. Drei HTML-label teardown is a source-level suspect, not yet a proven root cause.
- **Mobile width:** the fully loaded homepage overflowed at 390px. Identify the overflowing elements before changing layout.
- **Hero readability:** bright scene geometry crosses the headline and supporting text; the mobile headline dominates the viewport, leaving no hint of the following section.
- **Accessibility:** reduced motion stops continuous rendering in some places but does not consistently disable entrance animations, floating, rotation or capability transitions.
- **Rendering cost:** eleven possible homepage 3D placements, repeated scene reconstruction on scrolling, and separate lighting environments. Device-specific frame rates remain unmeasured.
- **Failure handling:** the loading glow is not a meaningful non-WebGL illustration; decorative-scene failures can affect the whole page. Readiness is not reset when scenes unmount.
- **Layout:** excessive repeated section spacing, a mispositioned mobile timeline marker, crowded capability labels, and broadly applied glass/glow treatments.
- **Quality checks:** all **13 existing tests passed**. Lint was executed and failed with **141 errors and 14 warnings**; errors are formatting-related. Current tests do not exercise scene teardown or mobile interactions.

### Missing from this repository
There is no registered design-study page or custom portfolio document matching the brief. Do not invent or replace those as part of preservation; leave them untouched unless their source is supplied.

## Proposed implementation stages

### 1. Make the existing experience reliable
- Isolate the reproduced transition error; move capability labels into a stable React-owned overlay if the teardown investigation confirms the identified ownership problem.
- Contain decorative-scene failures locally and provide meaningful static infrastructure/project illustrations for unavailable WebGL.
- Reset scene readiness correctly and verify repeated scrolling, category switching and project navigation.
- Preserve all content and external destinations throughout.

### 2. Refine the first screen and mobile layouts
- Preserve the exact headline and professional message, with Kapildev's identity clearly visible.
- Keep the immersive full-bleed infrastructure core but reposition and dim foreground geometry so text remains readable.
- Remove mobile overflow, compact typography and section rhythm, fix timeline markers, and leave a glimpse of the next section.
- Reduce ornamental gradients, neon borders and blur while retaining the dark cyan/blue technical identity.

### 3. Improve motion and rendering budgets
- Make reduced-motion and device preferences reactive and consistent across scenes and page transitions.
- Position selected capability categories instantly under reduced motion; fix wrapped-angle settling so rendering stops correctly.
- Limit simultaneous live project previews on constrained screens, keeping actual project scenes on their detail pages.
- Lower unnecessary geometry cost, stabilize memoized scene data and clean up listeners/resources without rewriting the scene architecture.

### 4. Strengthen engineering communication
- Distinguish CAPE cloud-resource connections and directional attack paths using its documented system design.
- Refine Nethra endpoint/compliance, JEDAI pipeline/container/database and Private RAG ingestion/retrieval visuals using existing assets and facts.
- Preserve the other three projects' documented behavior and all seven case-study URLs.
- Keep the existing journey, capabilities and four approach stages; add examples only from documented contributions.
- Make resume access available from the mobile menu and preserve email, GitHub and LinkedIn links.

### 5. Validate and save
- Add focused regression checks for lifecycle behavior, fallback containment and motion controls; retain concrete content-rule tests.
- Run the existing suite and lint, then inspect the platform's automatic TypeScript/build results. Do not run a Next.js build or introduce another framework.
- Check desktop/mobile layouts, every navigation item, capability selector, project link, diagram selection/pause/reset, return/next-project controls, resume response, contact destinations and 404 recovery.
- Exercise disabled WebGL and reduced-motion states; inspect console errors and failed requests after transitions.
- Reconcile the existing roadmap, record structural decisions, and commit the changes.

## Technical boundaries
- Keep source facts in `src/content/case-studies.ts`, adapted through `src/content/portfolio.ts`.
- Retain TanStack routing, lazy browser-only scene imports, semantic design tokens and existing design-system controls.
- No invented skills, certifications, achievements or strengthened metrics; no new services or backend changes.
- No blanket DOM monkey patches, suppressed transition errors, framework migration, or permanent mounting of every Canvas.

## Verification limits
Browser checks use software-rendered graphics. They can verify visibility, layout, interactions and errors, not real-device GPU performance or touch feel. After implementation, check scrolling and capability selection in the preview on your phone and desktop to assess smoothness.

**This stage delivers the audit and plan only; portfolio code has not been changed.** The 3D-game skill guided the scene reliability and verification audit.