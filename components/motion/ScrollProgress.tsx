"use client";
import { m, useScroll, useSpring } from "framer-motion";

/** Fine barre lumineuse de progression de lecture (se remplit depuis le bord de lecture : droite en arabe). */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 });
  return <m.div aria-hidden="true" style={{ scaleX }} className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-lime rtl:origin-right" />;
}
