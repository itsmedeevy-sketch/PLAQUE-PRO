"use client";
import { LazyMotion, MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Framer Motion en chargement allégé (LazyMotion + domAnimation) ; `reducedMotion="user"`
 * respecte prefers-reduced-motion pour toutes les animations de transformation.
 */
// Chargées après le premier affichage : le JS d'animation ne bloque pas le rendu.
const loadFeatures = () => import("./features").then((m) => m.default);

export default function MotionRoot({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
