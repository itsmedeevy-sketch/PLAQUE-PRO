import { OFFER } from "@/lib/config";
import { getDict, type Lang } from "@/lib/i18n";
import { waMessages, whatsappUrl } from "@/lib/whatsapp";
import Cta from "./Cta";
import { IconCheck, IconPin, IconTruck, IconWrench } from "./Icons";
import Reveal from "./motion/Reveal";
import { PlateGlyph, Swoosh } from "./OfferArt";

/**
 * Offre principale confirmée : la paire de plaques à 283 DH (370 DH avec la paire de supports, 405 DH avec supports personnalisés) (fond blanc pur #FFFFFF).
 * Casablanca : livraison + installation professionnelle gratuites, incluses dans le prix.
 * Hors Casablanca : livraison gratuite (l'installation n'y est jamais mentionnée).
 * Palette de la section : blanc, graphite #20252B, vert électrique #B7F000 (le vert n'est jamais utilisé en texte sur blanc).
 */
export default function Offer({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  const o = t.offer;
  const [front, rear, delivery, install] = o.items;
  return (
    <section id="offre" className="section relative overflow-hidden bg-white text-[#20252B]" aria-labelledby="offre-title">
      {/* Décor géométrique discret : trame de points, bande diagonale, traits « route » */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -end-16 top-10 h-64 w-72 opacity-[0.55] [background-image:radial-gradient(#20252B_1.2px,transparent_1.2px)] [background-size:18px_18px] [mask-image:linear-gradient(to_bottom_left,black,transparent_75%)] rtl:[mask-image:linear-gradient(to_bottom_right,black,transparent_75%)]" />
        <div className="absolute -start-24 bottom-10 h-20 w-[42rem] -rotate-[6deg] bg-[#B7F000]/[0.12] rtl:rotate-[6deg]" />
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#B7F000] via-[#B7F000] to-transparent rtl:bg-gradient-to-l" />
      </div>

      <div className="container-x relative">
        <Reveal>
          <div className="flex items-end justify-between gap-8">
            <div className="max-w-4xl">
              <span aria-hidden="true" className="block h-1.5 w-14 rounded-full bg-[#B7F000]" />
              <h2 id="offre-title" className="mt-5 text-h2 font-extrabold text-[#20252B]">{o.title}</h2>
              <Swoosh className="mt-3 h-4 w-44 sm:w-60 rtl:-scale-x-100" />
            </div>
            <PlateGlyph className="hidden h-16 w-auto shrink-0 opacity-90 md:block" />
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Panneau prix : graphite sur blanc, cadre façon plaque */}
          <Reveal delay={0.06} className="lg:col-span-7">
            <div data-testid="offer-card" className="relative h-full overflow-hidden rounded-[2rem] bg-[#20252B] p-7 text-white shadow-[0_34px_70px_-34px_rgba(32,37,43,0.65)] sm:p-10">
              <div aria-hidden="true" className="pointer-events-none absolute inset-3 rounded-[1.5rem] border border-white/15" />
              {[["start-6 top-6"], ["end-6 top-6"], ["start-6 bottom-6"], ["end-6 bottom-6"]].map(([pos]) => (
                <span key={pos} aria-hidden="true" className={`pointer-events-none absolute ${pos} h-2 w-2 rounded-full bg-white/25`} />
              ))}
              <div aria-hidden="true" className="pointer-events-none absolute -bottom-10 -end-10 h-56 w-56 rounded-full bg-[#B7F000]/[0.12]" />
              <div className="relative flex h-full flex-col">
                <p className="inline-flex w-fit items-center gap-2 rounded-full bg-[#B7F000] px-4 py-1.5 text-sm font-extrabold text-[#20252B]">
                  <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#20252B]" />{o.badge}
                </p>
                <p className="mt-7 text-lg font-extrabold uppercase tracking-[0.14em] text-white/85 sm:text-xl">{o.kicker}</p>
                <p dir="ltr" className="mt-1 flex items-baseline gap-3 rtl:flex-row-reverse" data-testid="offer-price" aria-label={`${OFFER.price} ${o.currency}`}>
                  <span className="text-[6rem] font-extrabold leading-none tracking-[-0.045em] text-white tabular-nums sm:text-[9rem]">{OFFER.price}</span>
                  <span className="text-3xl font-extrabold text-[#B7F000] sm:text-4xl">{o.currency}</span>
                </p>
                <Swoosh className="mt-2 h-5 w-full max-w-sm rtl:-scale-x-100" width={6} />
                <p className="mt-4 text-lg font-bold text-white/90" data-testid="offer-support-price">{o.withSupport}</p>
                <p className="mt-1 text-base text-white/70" data-testid="offer-support-extra">{o.supportsNote}</p>
                <div className="mt-auto flex flex-wrap gap-3 pt-9">
                  <Cta href={whatsappUrl(waMessages(lang).offer)} id="offer_order" className="w-full sm:w-auto">{o.cta}</Cta>
                  <Cta href="#configurateur" id="offer_config" variant="outline" arrow className="w-full sm:w-auto">{o.ctaConfig}</Cta>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Ce qui est inclus : deux plaques, puis livraison et installation */}
          <Reveal delay={0.14} className="lg:col-span-5">
            <div className="h-full rounded-[2rem] border border-zinc-200 bg-white p-6 shadow-[0_24px_50px_-34px_rgba(32,37,43,0.45)] sm:p-8">
              <h3 className="flex items-center gap-3 text-sm font-extrabold uppercase tracking-[0.16em] text-[#20252B]/70">
                <span aria-hidden="true" className="h-0.5 w-8 bg-[#B7F000]" />{o.includedTitle}
              </h3>
              <ul className="mt-6 grid grid-cols-2 gap-3 [counter-reset:plate]" data-testid="offer-items">
                {[front, rear].map((it) => (
                  <li key={it} className="group rounded-2xl border border-zinc-200 bg-zinc-50 p-3 transition duration-300 hover:-translate-y-1 hover:border-[#20252B]/40 hover:shadow-[0_14px_26px_-16px_rgba(32,37,43,0.45)]">
                    <div className="flex items-center justify-between">
                      <span aria-hidden="true" className="grid h-6 w-6 place-items-center rounded-full bg-[#B7F000] text-[#20252B]"><IconCheck width={14} height={14} strokeWidth={3.2} /></span>
                      <span aria-hidden="true" className="text-[0.7rem] font-extrabold tracking-widest text-[#20252B]/35 before:content-[counter(plate,decimal-leading-zero)]" style={{ counterIncrement: "plate" }} />
                    </div>
                    <PlateGlyph className="mt-2 h-auto w-full transition duration-300 group-hover:scale-[1.03]" />
                    <p className="mt-3 text-[0.95rem] font-bold leading-snug text-[#20252B]">{it}</p>
                  </li>
                ))}
                {[
                  [delivery, IconTruck],
                  [install, IconWrench],
                ].map(([label, Icon]) => {
                  const I = Icon as typeof IconTruck;
                  return (
                    <li key={label as string} className="col-span-2 flex items-center gap-4 rounded-2xl border border-zinc-200 p-3.5 transition duration-300 hover:border-[#20252B]/40 hover:bg-zinc-50">
                      <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#20252B] text-[#B7F000]"><I width={22} height={22} /></span>
                      <span className="text-base font-bold text-[#20252B]">{label as string}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Casablanca (livraison + installation) ≠ hors Casablanca (livraison seulement) : jamais mélangés */}
        <Reveal delay={0.1} className="mt-6">
          <div className="grid gap-6 lg:grid-cols-12">
            <div data-testid="offer-casa" className="relative flex flex-col overflow-hidden rounded-3xl border-2 border-[#B7F000] bg-[#B7F000]/[0.16] p-6 sm:p-8 lg:col-span-7">
              <IconPin aria-hidden="true" width={120} height={120} strokeWidth={1.2} className="pointer-events-none absolute -end-4 -top-4 text-[#20252B]/[0.07]" />
              <div className="relative flex flex-wrap items-center justify-between gap-3">
                <h3 className="flex items-center gap-3 text-2xl font-extrabold tracking-tight text-[#20252B]">
                  <span aria-hidden="true" className="grid h-10 w-10 place-items-center rounded-full bg-[#20252B] text-[#B7F000]"><IconPin width={20} height={20} /></span>{o.casaTitle}
                </h3>
                <span className="rounded-full bg-[#20252B] px-3.5 py-1 text-sm font-extrabold text-white">{o.casaBadge}</span>
              </div>
              <p className="relative mt-4 text-lg font-semibold text-[#20252B]">{o.casaText}</p>
              <Swoosh className="relative mt-auto h-8 w-full max-w-md pt-6 opacity-90 rtl:-scale-x-100" stroke="#20252B" width={5} />
            </div>
            <div data-testid="offer-outside" className="rounded-3xl border-2 border-dashed border-[#20252B]/30 bg-white p-6 sm:p-8 lg:col-span-5">
              <h3 className="text-2xl font-extrabold tracking-tight text-[#20252B]">{o.outsideTitle}</h3>
              <p className="mt-3 text-lg text-[#20252B]/80">{o.outsideText}</p>
              <Cta href={whatsappUrl(waMessages(lang).outside)} id="offer_outside" variant="outlineDark" className="mt-5 w-full sm:w-auto">{o.ctaOutside}</Cta>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
