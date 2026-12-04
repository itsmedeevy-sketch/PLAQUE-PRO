import Link from "next/link";
import { NAV_HREFS, SITE } from "@/lib/config";
import { getDict, homePath, type Lang } from "@/lib/i18n";
import { waMessages, whatsappUrl } from "@/lib/whatsapp";
import Logo from "./Logo";
import CookieSettings from "./CookieSettings";

const LEGAL_HREFS = ["/mentions-legales", "/confidentialite", "/conditions-generales"];
const a = "inline-block py-1.5 text-ash transition-colors hover:text-lime";

export default function Footer({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  const home = homePath(lang);
  const socials = Object.entries(SITE.social).filter(([, url]) => url) as [string, string][];
  return (
    <footer className="relative bg-midnight">
      <div className="border-b-4 border-[#B7F000] bg-white">
        <div className="container-x flex flex-col items-start justify-between gap-3 py-6 sm:flex-row sm:items-center">
          <Link href={home} aria-label={t.brandAria} className="inline-block py-1"><Logo size="footer" /></Link>
          <p className="max-w-md text-[#20252B]/80 sm:text-end">{t.footer.tagline}</p>
        </div>
      </div>
      <div className="container-x grid gap-10 pb-12 pt-14 sm:grid-cols-2 lg:grid-cols-3">
        <nav aria-label={t.footer.navAria}>
          <p className="mb-3 font-bold text-white">{t.footer.navTitle}</p>
          <ul>{t.nav.map((label, i) => (<li key={NAV_HREFS[i]}><Link href={`${home}${NAV_HREFS[i]}`} className={a}>{label}</Link></li>))}</ul>
        </nav>
        <div>
          <p className="mb-3 font-bold text-white">{t.footer.contactTitle}</p>
          <ul>
            <li><a href={whatsappUrl(waMessages(lang).general)} target="_blank" rel="noopener noreferrer" className={a}>{t.footer.whatsapp}</a></li>
            {SITE.phone && <li><a dir="ltr" href={`tel:${SITE.phone.replace(/\s/g, "")}`} className={a}>{SITE.phone}</a></li>}
            {SITE.email && <li><a dir="ltr" href={`mailto:${SITE.email}`} className={a}>{SITE.email}</a></li>}
            {socials.map(([name, url]) => (<li key={name}><a href={url} target="_blank" rel="noopener noreferrer" className={`${a} capitalize`}>{name}</a></li>))}
          </ul>
        </div>
        <div>
          <p className="mb-3 font-bold text-white">{t.footer.infoTitle}</p>
          <ul>
            {t.footer.legal.map((label, i) => (<li key={LEGAL_HREFS[i]}><Link href={LEGAL_HREFS[i]} hrefLang="fr" className={a}>{label}</Link></li>))}
            <li><CookieSettings /></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-x flex flex-col justify-between gap-2 py-6 text-sm text-ash sm:flex-row">
          <p>{t.footer.copyright(new Date().getFullYear())}</p>
          <p>{t.footer.dataNote}</p>
        </div>
      </div>
    </footer>
  );
}
