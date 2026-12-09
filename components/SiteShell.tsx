import type { ReactNode } from "react";
import { getDict, type Lang } from "@/lib/i18n";
import { I18nProvider } from "./I18n";
import Header from "./Header";
import Footer from "./Footer";
import WhatsAppFloat from "./WhatsAppFloat";
import Consent from "./Consent";
import RefCapture from "./RefCapture";
import MotionRoot from "./motion/MotionRoot";

/** Cadre commun aux deux langues : lien d'évitement, en-tête, contenu, pied de page, WhatsApp, cookies. */
export default function SiteShell({ lang, children }: { lang: Lang; children: ReactNode }) {
  const t = getDict(lang);
  return (
    <I18nProvider lang={lang}>
      <MotionRoot>
      <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-lime focus:px-5 focus:py-3 focus:font-bold focus:text-midnight">
        {t.skip}
      </a>
      <Header />
      <main id="contenu">{children}</main>
      <Footer lang={lang} />
      <WhatsAppFloat />
      <Consent />
      <RefCapture />
      </MotionRoot>
    </I18nProvider>
  );
}
