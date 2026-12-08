import { OFFER, SITE } from "@/lib/config";
import { getFaq } from "@/lib/faq";
import { getDict, type Lang } from "@/lib/i18n";
import { computeQuote, type OfferChoice } from "@/lib/pricing";
import Hero from "./Hero";
import Offer from "./Offer";
import Configurator from "./Configurator";
import HowToOrder from "./HowToOrder";
import Faq from "./Faq";
import Contact from "./Contact";
import JsonLd from "./JsonLd";

/** Page d'accueil (5 sections), rendue en français ou en arabe. */
const OFFERS_LD: OfferChoice[] = ["plates", "support", "custom"];

export default function Home({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  const sameAs = Object.values(SITE.social).filter(Boolean);
  const inLanguage = lang === "ar" ? "ar-MA" : "fr-MA";
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE.url}/#org`,
        name: "PLAQUE PRO",
        url: SITE.url,
        description: t.meta.description,
        ...(SITE.email ? { email: SITE.email } : {}),
        ...(SITE.phone ? { telephone: SITE.phone } : {}),
        ...(sameAs.length ? { sameAs } : {}),
      },
      { "@type": "WebSite", "@id": `${SITE.url}/#site`, url: SITE.url, name: "PLAQUE PRO", inLanguage, publisher: { "@id": `${SITE.url}/#org` } },
      {
        "@type": "Service",
        "@id": `${SITE.url}/#service`,
        name: lang === "ar" ? "طلب لوحات الترقيم" : "Commande de plaques d'immatriculation",
        serviceType: lang === "ar" ? "لوحات الترقيم" : "Plaques d'immatriculation",
        provider: { "@id": `${SITE.url}/#org` },
        areaServed: { "@type": "Country", name: lang === "ar" ? "المغرب" : "Maroc" },
        offers: {
          "@type": "Offer",
          name: lang === "ar" ? "زوج لوحات الترقيم" : "La paire de plaques (avant + arrière)",
          price: String(OFFER.price),
          priceCurrency: "MAD",
          areaServed: { "@type": "Country", name: lang === "ar" ? "المغرب" : "Maroc" },
          description: t.offer.casaText,
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: lang === "ar" ? "العروض" : "Nos offres",
          itemListElement: OFFERS_LD.map((o) => ({ "@type": "Offer", name: t.config.options[o].name, price: String(computeQuote(o).total), priceCurrency: "MAD" })),
        },
      },
      {
        "@type": "FAQPage",
        inLanguage,
        mainEntity: getFaq(lang).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };
  return (
    <>
      <JsonLd data={graph} />
      <Hero lang={lang} />
      <Offer lang={lang} />
      <Configurator />
      <HowToOrder lang={lang} />
      <Faq />
      <Contact lang={lang} />
    </>
  );
}
