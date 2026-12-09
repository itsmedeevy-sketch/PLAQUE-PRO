"use client";
import { useId, useState } from "react";
import { track } from "@/lib/analytics";
import { OFFER_CHOICES, TEXT_MAX, buildConfigMessage, computeQuote, isTextValid, sanitizeText, type OfferChoice } from "@/lib/pricing";
import { whatsappUrl } from "@/lib/whatsapp";
import Cta from "./Cta";
import { IconCheck } from "./Icons";
import Reveal from "./motion/Reveal";
import { useI18n } from "./I18n";
import SupportPreview from "./SupportPreview";

/**
 * Configurateur : trois offres par paire (plaque seule 283, plaque + support 370, plaque + support personnalisé 405).
 * Les supports ne se vendent jamais seuls ; la personnalisation (texte libre) ne concerne que les supports.
 * Tous les prix viennent de lib/config.ts (PRICING) via lib/pricing.ts.
 */
export default function Configurator() {
  const { lang, t } = useI18n();
  const c = t.config;
  const g = t.german;
  const cur = t.offer.currency;
  const uid = useId().replace(/:/g, "");
  const [offer, setOffer] = useState<OfferChoice>("plates");
  const [text, setText] = useState("");
  const quote = computeQuote(offer);
  const custom = offer === "custom";
  const textOk = !custom || isTextValid(text);
  const textClean = sanitizeText(text).trim();
  const money = (n: number) => `${n} ${cur}`;
  const choose = (o: OfferChoice) => {
    setOffer(o);
    track("view_content", { offer: o, value: computeQuote(o).total, currency: "MAD" });
  };
  const hasGerman = (o: OfferChoice) => o !== "plates";

  return (
    <section id="configurateur" className="section section-edge bg-graphite" aria-labelledby="config-title">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">{c.eyebrow}</p>
          <h2 id="config-title" className="mt-3 max-w-2xl text-h2 font-extrabold">{c.title}</h2>
          <p className="mt-4 max-w-2xl text-xl text-ash">{c.intro}</p>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-7">
            <fieldset>
              <legend className="sr-only">{c.optionsAria}</legend>
              <div className="grid gap-4" role="radiogroup" aria-label={c.optionsAria}>
                {OFFER_CHOICES.map((o, i) => {
                  const on = offer === o;
                  return (
                    <label key={o} data-testid={`option-${o}`} className={`group relative flex cursor-pointer items-start gap-4 rounded-2xl border-2 p-4 transition-all duration-300 sm:p-5 ${on ? "border-lime bg-lime/[0.08] shadow-[0_18px_40px_-24px_rgba(199,243,107,0.5)]" : "border-line bg-midnight/50 hover:border-white/30"} focus-within:ring-2 focus-within:ring-lime/50`}>
                      <input type="radio" name={`${uid}-offer`} value={o} checked={on} onChange={() => choose(o)} className="peer sr-only" />
                      <span aria-hidden="true" className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 transition-colors ${on ? "border-lime bg-lime text-midnight" : "border-white/30 text-transparent"}`}>{on ? <IconCheck width={16} height={16} strokeWidth={3.2} /> : <span className="text-xs font-extrabold text-white/40">{i + 1}</span>}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-xl font-extrabold tracking-tight">{c.options[o].name}</span>
                        <span className="mt-1 block text-ash">{c.options[o].desc}</span>
                        {hasGerman(o) && (
                          <span className="mt-2 block">
                            <span className="block text-base font-bold">{g.name}</span>
                            <span className="block text-[0.7rem] font-bold uppercase tracking-[0.18em] text-ash/70" data-testid={`option-${o}-original`}>{g.mention}</span>
                          </span>
                        )}
                        <span dir="auto" className="mt-2 block text-lg font-extrabold text-lime tabular-nums" data-testid={`option-${o}-price`}>{c.priceDetail[o]}</span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            {custom && (
              <div className="mt-6 rounded-2xl border border-line bg-midnight/60 p-5 sm:p-6" data-testid="text-picker">
                <h3 className="text-lg font-extrabold">{c.textTitle}</h3>
                <p className="mt-1 text-ash">{c.textHelp}</p>
                <label htmlFor={`${uid}-text`} className="mt-4 block text-sm font-bold">{c.textLabel}</label>
                <input
                  id={`${uid}-text`}
                  data-testid="custom-text"
                  type="text"
                  value={text}
                  maxLength={TEXT_MAX}
                  autoComplete="off"
                  placeholder={c.textPh}
                  aria-invalid={!textOk && text !== ""}
                  aria-describedby={`${uid}-text-note`}
                  onChange={(e) => setText(sanitizeText(e.target.value))}
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-midnight px-4 py-3.5 text-base text-white placeholder:text-white/35 hover:border-white/30 focus:border-lime focus:outline-none focus:ring-2 focus:ring-lime/30 aria-[invalid=true]:border-[#ff9b8f]"
                />
                {!textOk && text !== "" && <p role="alert" className="mt-2 text-sm text-[#ff9b8f]">{c.textRequired}</p>}
                <p id={`${uid}-text-note`} className="mt-3 text-sm text-ash">{c.textNote}</p>
              </div>
            )}
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="overflow-hidden rounded-3xl border border-line bg-midnight shadow-[0_30px_70px_-40px_rgba(0,0,0,0.9)]" data-testid="config-summary">
              <div className="bg-[radial-gradient(70%_80%_at_50%_0%,#2f3943_0%,#14181d_60%,#090B0E_100%)] p-5 sm:p-6">
                <SupportPreview offer={offer} text={custom ? textClean : ""} uid={`${uid}main`} label={c.previewAria} />
                <p className="mt-2 text-center text-xs font-bold uppercase tracking-wider text-ash/80">{t.specimen} — {c.previewNote}</p>
              </div>
              <div className="p-5 sm:p-7">
                <h3 className="text-sm font-extrabold uppercase tracking-[0.16em] text-ash">{c.summaryTitle}</h3>
                <dl className="mt-4 space-y-3 text-lg" aria-live="polite">
                  {quote.baseKind === "plates" ? (
                    <div className="flex items-baseline justify-between gap-4"><dt>{c.lines.plates}</dt><dd dir="ltr" className="font-extrabold tabular-nums" data-testid="line-plate">{money(quote.base)}</dd></div>
                  ) : (
                    <div className="flex items-baseline justify-between gap-4">
                      <dt>{c.lines.bundle}<span className="mt-1 block text-sm font-bold">{g.name}</span><span className="block text-[0.7rem] font-bold uppercase tracking-[0.18em] text-ash/70">{g.mention}</span></dt>
                      <dd dir="ltr" className="font-extrabold tabular-nums" data-testid="line-bundle">{money(quote.base)}</dd>
                    </div>
                  )}
                  {quote.customFee !== null && (
                    <>
                      <div className="flex items-baseline justify-between gap-4"><dt>{c.lines.fee}</dt><dd dir="ltr" className="font-extrabold tabular-nums" data-testid="line-fee">+{money(quote.customFee)}</dd></div>
                      <div className="flex items-baseline justify-between gap-4"><dt>{c.lines.text}</dt><dd className="text-end font-extrabold break-words" data-testid="line-text">{textClean || "—"}</dd></div>
                    </>
                  )}
                  <div className="border-t border-line pt-4">
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="text-xl font-extrabold">{c.lines.total}</dt>
                      <dd dir="ltr" className="text-3xl font-extrabold text-lime tabular-nums" data-testid="line-total">{money(quote.total)}</dd>
                    </div>
                  </div>
                </dl>
                <div className="mt-6">
                  {textOk ? (
                    <Cta href={whatsappUrl(buildConfigMessage(lang, offer, textClean))} id={`config_order_${offer}`} trackParams={{ offer, value: quote.total, currency: "MAD" }} className="w-full">{c.cta}</Cta>
                  ) : (
                    <button type="button" disabled className="min-h-[3.25rem] w-full cursor-not-allowed rounded-full border-2 border-white/15 px-5 py-3 text-base font-bold text-white/50">{c.ctaNeedText}</button>
                  )}
                </div>
                <ul className="mt-5 space-y-2 text-sm text-ash">
                  {[c.verify, c.visibility, c.delivery].map((x) => (
                    <li key={x} className="flex gap-2"><span aria-hidden="true" className="mt-0.5 text-lime"><IconCheck width={16} height={16} strokeWidth={3} /></span>{x}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
