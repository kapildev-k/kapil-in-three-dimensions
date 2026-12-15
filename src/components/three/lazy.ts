import { lazy } from "react";

// Scene modules load only in the browser, when their section nears the viewport.
export const HeroScene = lazy(() => import("./HeroScene"));
export const AboutSculpture = lazy(() => import("./AboutSculpture"));
export const SkillsOrbit = lazy(() => import("./SkillsOrbit"));
export const ProjectScene = lazy(() => import("./ProjectScene"));
export const ContactSphere = lazy(() => import("./ContactSphere"));
export const PortfolioNetwork = lazy(() => import("./PortfolioNetwork"));
export const ArchitectureFlow = lazy(() => import("./ArchitectureFlow"));
