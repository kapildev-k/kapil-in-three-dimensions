import { useHydrated } from "@tanstack/react-router";
import { useReducedMotion } from "motion/react";

/** SSR and the first client render agree; the preference applies after hydration. */
export function useSafeReducedMotion() {
  const hydrated = useHydrated();
  const reduced = useReducedMotion();
  return hydrated && reduced === true;
}
