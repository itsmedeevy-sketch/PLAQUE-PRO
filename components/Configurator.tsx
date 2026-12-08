"use client";
import { useId, useRef, useState } from "react";
import { track } from "@/lib/analytics";
import { BRANDS, BRAND_MAX, SUPPORT_CHOICES, buildConfigMessage, computeQuote, isBrandValid, sanitizeBrand, type SupportChoice } from "@/lib/pricing";
import { whatsappUrl } from "@/lib/whatsapp";
import Cta from "./Cta";
import { IconCheck } from "./Icons";
import Reveal from "./motion/Reveal";
import { useI18n } from "./I18n";
import SupportPreview from "./SupportPreview";

/**
 * Configurateur : plaque seule / plaque + support / plaque + support personnalisé.
 * Tous les prix viennent de lib/config.ts (PRICING) via lib/pricing.ts. Le tarif du support
 * personnalisé n'étant pas validé, il n'est jamais affiché ni additionné tant qu'il vaut `null`.
 */
export default function Configurator() {
  const { lang, t } = useI18n();
  const c = t.config;
  const cur = t.offer.currency;
  const uid = useId().replace(/:/g, "");
  const [support, setSupport] = useState<SupportChoice>("none");
  const [brand, setBrand] = useState("");
  const [other, setOther] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  const quote = computeQuote({ support });
  const custom = support === "custom";
  const brandOk = !custom || isBrandValid(brand);
  const brandClean = sanitizeBrand(brand).trim();
  const money = (n: number) => `${n} ${cur}`;

  const choose = (s: SupportChoice) => {
    setSupport(s);
    track("model_select", { model: `config_${s}` });
  };
  const pickBrand = (b: string) => { setOther(false); setBrand(b); };
  const pickOther = () => {
    setOther(true);
    setBrand("");
    setTimeout(() => input.current?.focus(), 0);
  };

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
                {SUPPORT_CHOICES.map((s, i) => {
                  const on = support === s;
                  return (
                    <label key={s} data-testid={`option-${s}`} className={`group relative flex cursor-pointer items-start gap-4 rounded-2xl border-2 p-4 transition-all duration-300 sm:p-5 ${on ? "border-lime bg-lime/[0.08] shadow-[0_18px_40px_-24px_rgba(199,243,107,0.5)]" : "border-line bg-midnight/50 hover:border-white/30"} focus-within:ring-2 focus-within:ring-lime/50`}>
                      <input type="radio" name={`${uid}-support`} value={s} checked={on} onChange={() => choose(s)} className="peer sr-only" />
                      <span aria-hidden="true" className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 transition-colors ${on ? "border-lime bg-lime text-midnight" : "border-white/30 text-transparent"}`}>{on ? <IconCheck width={16} height={16} strokeWidth={3.2} /> : <span className="text-xs font-extrabold text-white/40">{i + 1}</span>}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-xl font-extrabold tracking-tight">{c.options[s].name}</span>
                        <span className="mt-1 block text-ash">{c.options[s].desc}</span>
                        <span dir="auto" className="mt-2 block text-lg font-extrabold text-lime tabular-nums" data-testid={`option-${s}-price`}>{c.priceDetail[s]}</span>
                        {s === "custom" && <span className="mt-0.5 block text-sm text-ash">{c.customPriceNote}</span>}
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            {custom && (
              <div className="mt-6 rounded-2xl border border-line bg-midnight/60 p-5 sm:p-6" data-testid="brand-picker">
                <h3 className="text-lg font-extrabold">{c.brandTitle}</h3>
                <p className="mt-1 text-ash">{c.brandHelp}</p>
                <div className="mt-4 flex flex-wrap gap-2.5" role="group" aria-label={c.brandTitle}>
                  {BRANDS.map((b) => {
                    const on = !other && brand === b;
                    return (
                      <button key={b} type="button" aria-pressed={on} onClick={() => pickBrand(b)} className={`min-h-11 rounded-full border-2 px-4 text-[0.95rem] font-bold transition-colors ${on ? "border-lime bg-lime text-midnight" : "border-white/20 text-white hover:border-lime hover:text-lime"}`}>{b}</button>
                    );
                  })}
                  <button type="button" aria-pressed={other} onClick={pickOther} className={`min-h-11 rounded-full border-2 border-dashed px-4 text-[0.95rem] font-bold transition-colors ${other ? "border-lime bg-lime text-midnight" : "border-white/30 text-white hover:border-lime hover:text-lime"}`}>{c.brandOther}</button>
                </div>
                {other && (
                  <div className="mt-4">
                    <label htmlFor={`${uid}-brand`} className="block text-sm font-bold">{c.brandLabel}</label>
                    <input
                      ref={input}
                      id={`${uid}-brand`}
                      type="text"
                      value={brand}
                      maxLength={BRAND_MAX}
                      autoComplete="off"
                      placeholder={c.brandPh}
                      aria-invalid={!brandOk}
                      aria-describedby={!brandOk ? `${uid}-brand-err` : undefined}
                      onChange={(e) => setBrand(sanitizeBrand(e.target.value))}
                      className="mt-1.5 w-full rounded-xl border border-white/15 bg-midnight px-4 py-3.5 text-base text-white placeholder:text-white/35 hover:border-white/30 focus:border-lime focus:outline-none focus:ring-2 focus:ring-lime/30 aria-[invalid=true]:border-[#ff9b8f]"
                    />
                  </div>
                )}
                {!brandOk && brand !== "" && <p id={`${uid}-brand-err`} role="alert" className="mt-2 text-sm text-[#ff9b8f]">{c.brandRequired}</p>}
              </div>
            )}

            <div className="mt-8 grid gap-4 sm:grid-cols-2" data-testid="support-compare">
              <h3 className="sr-only">{c.compareTitle}</h3>
              {(["standard", "custom"] as const).map((k) => (
                <figure key={k} className="rounded-2xl border border-line bg-midnight/50 p-4">
                  <SupportPreview support={k} brand={k === "custom" ? (brandClean || BRANDS[0]) : ""} uid={`${uid}c${k}`} label={k === "standard" ? c.standardTitle : c.customTitle} />
                  <figcaption className="mt-3">
                    <span className="block font-extrabold">{k === "standard" ? c.standardTitle : c.customTitle}</span>
                    <span className="block text-sm text-ash">{k === "standard" ? c.standardText : c.customText}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="overflow-hidden rounded-3xl border border-line bg-midnight shadow-[0_30px_70px_-40px_rgba(0,0,0,0.9)]" data-testid="config-summary">
              <div className="bg-[radial-gradient(70%_80%_at_50%_0%,#2f3943_0%,#14181d_60%,#090B0E_100%)] p-5 sm:p-6">
                <SupportPreview support={support} brand={custom ? brandClean : ""} uid={`${uid}main`} label={c.previewAria} />
                <p className="mt-2 text-center text-xs font-bold uppercase tracking-wider text-ash/80">{t.specimen} — {c.previewNote}</p>
              </div>
              <div className="p-5 sm:p-7">
                <h3 className="text-sm font-extrabold uppercase tracking-[0.16em] text-ash">{c.summaryTitle}</h3>
                <dl className="mt-4 space-y-3 text-lg" aria-live="polite">
                  <div className="flex items-baseline justify-between gap-4"><dt>{c.lines.plate}</dt><dd dir="ltr" className="font-extrabold tabular-nums" data-testid="line-plate">{money(quote.plate)}</dd></div>
                  {support === "standard" && <div className="flex items-baseline justify-between gap-4"><dt>{c.lines.standard}</dt><dd dir="ltr" className="font-extrabold tabular-nums" data-testid="line-support">+{money(quote.supportExtra!)}</dd></div>}
                  {custom && (
                    <>
                      <div className="flex items-baseline justify-between gap-4"><dt>{c.lines.brand}</dt><dd className="font-extrabold" data-testid="line-brand">{brandClean || "—"}</dd></div>
                      <div className="flex items-baseline justify-between gap-4"><dt>{c.lines.custom}</dt><dd className="text-end font-bold" data-testid="line-support">{quote.pending ? c.pendingPrice : <span dir="ltr" className="tabular-nums">+{money(quote.supportExtra!)}</span>}</dd></div>
                    </>
                  )}
                  <div className="border-t border-line pt-4">
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="text-xl font-extrabold">{c.lines.total}</dt>
                      <dd dir="ltr" className="text-3xl font-extrabold text-lime tabular-nums" data-testid="line-total">{money(quote.total ?? quote.plate)}</dd>
                    </div>
                    {quote.pending && <p className="mt-1 text-end text-sm text-ash" data-testid="total-pending">{c.pendingTotal}</p>}
                  </div>
                </dl>
                <div className="mt-6">
                  {brandOk ? (
                    <Cta href={whatsappUrl(buildConfigMessage(lang, { support, brand: brandClean }))} id={`config_order_${support}`} className="w-full">{c.cta}</Cta>
                  ) : (
                    <button type="button" disabled className="min-h-[3.25rem] w-full cursor-not-allowed rounded-full border-2 border-white/15 px-5 py-3 text-base font-bold text-white/50">{c.ctaNeedBrand}</button>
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
