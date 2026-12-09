"use client";
import Link from "next/link";
import type { ReactNode } from "react";
import { track, type TrackEvent } from "@/lib/analytics";
import { REF_KEY, withRef } from "@/lib/attribution";
import { useI18n } from "./I18n";
import { IconArrow, WhatsAppBadge } from "./Icons";

type Variant = "primary" | "outline" | "light" | "dark" | "outlineDark";

const styles: Record<Variant, string> = {
  primary: "bg-lime text-midnight border-lime hover:bg-white hover:border-white hover:shadow-[0_0_32px_-4px_rgba(199,243,107,0.6)]",
  outline: "bg-transparent text-white border-white/30 hover:border-lime hover:text-lime",
  light: "bg-white text-midnight border-white hover:bg-lime hover:border-lime",
  // pour les sections à fond blanc
  dark: "bg-midnight text-white border-midnight hover:bg-graphite-2 hover:border-graphite-2 hover:shadow-[0_10px_30px_-10px_rgba(9,11,14,0.55)]",
  outlineDark: "bg-transparent text-midnight border-midnight/30 hover:border-midnight hover:bg-midnight hover:text-white",
};

interface Props {
  href: string;
  children: ReactNode;
  variant?: Variant;
  /** identifiant de tracking, ex. "hero_primary" */
  id: string;
  className?: string;
  event?: TrackEvent;
  onClick?: () => void;
  /** paramètres d'événement supplémentaires (offre, valeur, devise) — jamais de donnée personnelle */
  trackParams?: Record<string, string | number | boolean>;
  /** flèche animée (liens internes) */
  arrow?: boolean;
}

export default function Cta({ href, children, variant = "primary", id, className = "", event, onClick, arrow = false, trackParams }: Props) {
  const { t } = useI18n();
  const isWa = href.startsWith("https://wa.me");
  const cls = `group btn-shine relative inline-flex min-h-[3.25rem] items-center justify-center gap-2 min-[400px]:gap-2.5 overflow-hidden rounded-full border-2 px-4 py-3.5 text-center min-[400px]:px-5 sm:px-7 text-[0.92rem] min-[400px]:text-base font-bold transition-all duration-300 ease-out active:scale-[0.97] ${styles[variant]} ${className}`;
  const handle = (e: React.MouseEvent<HTMLAnchorElement>) => {
    track(event ?? (isWa ? "whatsapp_click" : "cta_click"), { cta: id, ...trackParams });
    if (isWa) {
      try { e.currentTarget.href = withRef(href, sessionStorage.getItem(REF_KEY) ?? "", t.whatsapp.refLabel); } catch { /* lien d'origine conservé */ }
    }
    onClick?.();
  };
  const inner = (
    <>
      {isWa && <WhatsAppBadge size={30} />}
      <span className="relative">{children}</span>
      {arrow && !isWa && <IconArrow className="relative transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />}
    </>
  );
  if (isWa) return (<a href={href} target="_blank" rel="noopener noreferrer" className={cls} onClick={handle}>{inner}</a>);
  return (<Link href={href} className={cls} onClick={handle}>{inner}</Link>);
}
