"use client";
import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Amplitude de parallaxe en px : réduite sur mobile, nulle si l'utilisateur demande moins de mouvement.
 * Retourne 0 côté serveur / avant hydratation (pas de saut visuel).
 */
export function useParallaxAmount(desktop: number, mobile = desktop * 0.4): number {
  const reduce = useReducedMotion();
  const [small, setSmall] = useState<boolean | null>(null);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const on = () => setSmall(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  if (reduce || small === null) return 0;
  return small ? mobile : desktop;
}
