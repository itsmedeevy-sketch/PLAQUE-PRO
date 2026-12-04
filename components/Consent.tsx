"use client";
import { useEffect, useState } from "react";
import Script from "next/script";
import Link from "next/link";
import { SITE } from "@/lib/config";
import { useI18n } from "./I18n";
import { CONSENT_KEY, readConsent, type Consent } from "@/lib/analytics";

const HAS_TRACKERS = Boolean(SITE.gaId || SITE.metaPixelId);

function store(v: "granted" | "denied") {
  try { localStorage.setItem(CONSENT_KEY, v); } catch { /* stockage indisponible */ }
  window.dispatchEvent(new CustomEvent("pf:consent", { detail: v }));
}

/**
 * Bannière de consentement + chargement conditionnel des traceurs.
 * Sans identifiant GA / Pixel configuré : aucun cookie tiers, donc aucune bannière.
 */
export default function Consent() {
  const { t } = useI18n();
  const [consent, setConsent] = useState<Consent>(null);
  const [ready, setReady] = useState(false);
  const [forceOpen, setForceOpen] = useState(false);
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    setConsent(readConsent());
    setReady(true);
    // La bannière apparaît juste après le chargement : elle ne concurrence pas le LCP du hero.
    const id = window.setTimeout(() => setArmed(true), 2200);
    const onConsent = (e: Event) => { setConsent((e as CustomEvent<Consent>).detail); setForceOpen(false); };
    const onOpen = () => setForceOpen(true);
    window.addEventListener("pf:consent", onConsent);
    window.addEventListener("pf:open-consent", onOpen);
    return () => { window.clearTimeout(id); window.removeEventListener("pf:consent", onConsent); window.removeEventListener("pf:open-consent", onOpen); };
  }, []);

  if (!HAS_TRACKERS || !ready) return null;
  const show = (consent === null && armed) || forceOpen;

  return (
    <>
      {consent === "granted" && SITE.gaId && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${SITE.gaId}`} strategy="afterInteractive" />
          <Script id="ga-init" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config','${SITE.gaId}',{anonymize_ip:true});`}</Script>
        </>
      )}
      {consent === "granted" && SITE.metaPixelId && (
        <Script id="meta-pixel" strategy="afterInteractive">{`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${SITE.metaPixelId}');fbq('track','PageView');`}</Script>
      )}
      {show && (
        <div role="dialog" aria-modal="false" aria-label={t.consent.aria} className="fixed inset-x-3 bottom-3 z-[60] rounded-2xl border border-line bg-graphite-2 p-5 text-white shadow-2xl shadow-black/60 sm:inset-x-auto sm:bottom-6 sm:start-6 sm:max-w-[26rem]">
          <p className="text-base">
            {t.consent.text} <Link href="/confidentialite" className="font-bold text-lime underline underline-offset-2">{t.consent.more}</Link>
          </p>
          <div className="mt-4 flex gap-2">
            <button type="button" onClick={() => store("denied")} className="min-h-[3rem] flex-1 rounded-full border border-white/30 px-5 py-2.5 text-base font-bold transition-colors hover:border-lime hover:text-lime">{t.consent.refuse}</button>
            <button type="button" onClick={() => store("granted")} className="min-h-[3rem] flex-1 rounded-full border border-lime bg-lime px-5 py-2.5 text-base font-bold text-midnight transition-colors hover:bg-white">{t.consent.accept}</button>
          </div>
        </div>
      )}
    </>
  );
}
