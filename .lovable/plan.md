# Immersive 3D portfolio upgrade

## Direction
Keep the verified content, dark Command Lab theme and existing routes. Add one immersive desktop 3D network rather than separate canvases in every section. Mobile and reduced-motion visitors receive lightweight static visuals and the same real HTML content.

## Changes
1. **Hero and scroll story:** full-screen 25-node network with AWS/service labels, a cyan attack path, flowing packets, bloom, fog and pointer parallax. ScrollTrigger moves the camera between section viewpoints and changes highlighted node groups. Hero gains the confirmed Open to work badge, exact pitch and three requested actions.
2. **Skills:** floating 3D skill nodes integrated into the scroll scene, plus accessible HTML skill controls. Hover/focus shows only project usage supported by owner case studies; owner-confirmed skills without project evidence are labelled as experience, not assigned to a project.
3. **Projects:** pointer-driven 3D tilt cards and hover glow. Case studies gain a lazy-loaded layered 3D architecture view built from the real node/edge data, with animated packets and Replay flow; retain the selectable SVG as the accessible/mobile view.
4. **Recruiter tools:** sticky Resume, GitHub, LinkedIn and Email actions, plus a 60-second summary dialog containing profile, three core skill areas, three flagship projects, role fit and contact details.
5. **Polish and quality:** Lenis smooth scrolling, GSAP section reveals, a brief loading treatment and refined custom cursor. Cap DPR at 1.5, code-split WebGL, pause when hidden, avoid Drei HTML teardown, and preserve SEO/accessibility.

## Technical details
- Add `@react-three/postprocessing`, `gsap` and `lenis`; retain TanStack Start and React 19.
- Create pure TypeScript scene/skill-evidence helpers with focused tests.
- Update the architecture rule to allow lazy WebGL enhancement with static fallbacks, superseding the prior 2D-only presentation rule.
- Verify content tests, production build signals, 3D screenshots, replay, summary dialog, navigation, reduced motion and mobile overflow.
