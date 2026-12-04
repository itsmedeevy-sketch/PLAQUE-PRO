import { SITE } from "@/lib/config";
import { getDict, type Lang } from "@/lib/i18n";
import { waMessages, whatsappUrl } from "@/lib/whatsapp";
import Cta from "./Cta";
import ProForm from "./ProForm";
import Reveal from "./motion/Reveal";

export default function Contact({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  return (
    <section id="contact" className="section section-edge overflow-hidden bg-graphite" aria-labelledby="contact-title">
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 start-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-lime/[0.07] blur-3xl rtl:translate-x-1/2" />
      <div className="container-x relative grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <Reveal className="min-w-0">
          <h2 id="contact-title" className="text-h2 font-extrabold">{t.contact.title}</h2>
          <p className="mt-4 max-w-md text-xl text-ash">{t.contact.intro}</p>
          <Cta href={whatsappUrl(waMessages(lang).final)} id="contact_whatsapp" className="mt-8 w-full sm:w-auto">{t.contact.whatsapp}</Cta>
          <p className="mt-3 text-lg text-ash">WhatsApp : <a dir="ltr" href={whatsappUrl(waMessages(lang).general)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-bold text-white underline underline-offset-4">{SITE.whatsappDisplay}</a></p>
          {(SITE.phone || SITE.email) && (
            <ul className="mt-8 space-y-2 text-lg">
              {SITE.phone && <li><a dir="ltr" href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="underline underline-offset-4">{SITE.phone}</a></li>}
              {SITE.email && <li><a dir="ltr" href={`mailto:${SITE.email}`} className="underline underline-offset-4">{SITE.email}</a></li>}
            </ul>
          )}
          <p className="mt-10 max-w-md border-t border-line pt-6 text-base text-ash">{t.contact.partnerNote}</p>
          <p className="mt-4 max-w-md text-base text-ash">
            <strong className="text-white">{t.contact.secureStrong}</strong>{t.contact.secureRest}
          </p>
        </Reveal>
        <Reveal delay={0.12}><ProForm /></Reveal>
      </div>
    </section>
  );
}
