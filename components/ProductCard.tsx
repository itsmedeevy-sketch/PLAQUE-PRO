"use client";
import Image from "next/image";
import { useRef, type PointerEvent } from "react";
import { m, useScroll, useTransform } from "framer-motion";
import type { Product } from "@/lib/catalog";
import { track } from "@/lib/analytics";
import { OFFER, PRICING } from "@/lib/config";
import { whatsappUrl } from "@/lib/whatsapp";
import { useI18n } from "./I18n";
import Cta from "./Cta";
import Plate from "./Plate";
import { useParallaxAmount } from "./motion/useParallax";

const SIZE = { long: "w-full max-w-[380px]", carre: "w-[52%] max-w-[215px]" } as const;

export default function ProductCard({ product, image, price, index }: { product: Product; image?: string; price?: string; index: number }) {
  const { t } = useI18n();
  const copy = t.models.products[product.id];
  const shapes = Array.from(new Set(product.formats.map((f) => f.shape)));
  const isOffer = (OFFER.appliesTo as readonly string[]).includes(product.id);
  const ref = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const amount = useParallaxAmount(16, 8);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [amount, -amount]);

  const select = () => track("model_select", { model: product.id });

  // Lumière qui suit le pointeur + légère inclinaison (appareils à souris uniquement ; CSS pur, sans re-rendu).
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !stage.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    stage.current.style.setProperty("--mx", `${px * 100}%`);
    stage.current.style.setProperty("--my", `${py * 100}%`);
    stage.current.style.setProperty("--rx", `${(0.5 - py) * 7}deg`);
    stage.current.style.setProperty("--ry", `${(px - 0.5) * 9}deg`);
  };
  const leave = () => {
    stage.current?.style.setProperty("--rx", "0deg");
    stage.current?.style.setProperty("--ry", "0deg");
  };

  return (
    <m.article
      ref={ref}
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.85, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <div className="group flex h-full flex-col overflow-hidden lg:flex-row rounded-3xl border border-line bg-graphite transition-[border-color,box-shadow,transform] duration-500 hover:-translate-y-1 hover:border-lime/50 hover:shadow-[0_24px_60px_-24px_rgba(199,243,107,0.35)]" data-testid="card">
      <div
        ref={stage}
        onPointerMove={move}
        onPointerLeave={leave}
        className="relative aspect-[5/4] overflow-hidden bg-midnight lg:aspect-auto lg:min-h-[26rem] lg:w-[46%] lg:shrink-0 [--mx:50%] [--my:40%] [--rx:0deg] [--ry:0deg]"
      >
        {image ? (
          <m.div style={{ y }} className="absolute -inset-4">
            <Image src={image} alt={copy.name} fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
          </m.div>
        ) : (
          <>
            {/* éclairage de studio */}
            <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_0%,#2f3943_0%,#14181d_55%,#090B0E_100%)]" />
            {/* lumière qui suit le pointeur */}
            <div aria-hidden="true" className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: "radial-gradient(260px circle at var(--mx) var(--my), rgba(199,243,107,0.22), transparent 70%)" }} />
            <m.div style={{ y }} dir="ltr" className="absolute inset-0 flex items-center justify-center">
              <div className="flex w-full flex-col items-center gap-5 px-[7%] transition-transform duration-300 ease-out [transform:perspective(900px)_rotateX(var(--rx))_rotateY(var(--ry))]">
                {shapes.map((s, i) => (
                  <Plate key={s} shape={s} uid={`pc${index}${i}`} label={t.plateAria} className={`drop-shadow-[0_14px_22px_rgba(0,0,0,0.65)] ${SIZE[s]}`} />
                ))}
              </div>
            </m.div>
            {/* ombre portée au sol */}
            <div aria-hidden="true" className="absolute inset-x-[18%] bottom-[7%] h-6 rounded-[50%] bg-black/70 blur-xl" />
            <p className="absolute bottom-3 start-3 rounded-full border border-line bg-midnight/80 px-3 py-1 text-[0.7rem] font-bold uppercase tracking-wider text-ash">{t.specimen}</p>
          </>
        )}
        <span aria-hidden="true" className="absolute end-4 top-4 text-sm font-bold tabular-nums text-lime">0{index + 1}</span>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <p className="eyebrow !text-ash">{copy.short}</p>
        <h3 className="mt-2 text-2xl font-extrabold tracking-tight">{copy.name}</h3>
        <p className="mt-3 text-ash">{copy.description}</p>
        <div className="mt-6">
          <p className="text-sm font-bold text-white">{t.models.formatsTitle}</p>
          <ul className="mt-2 space-y-1.5">
            {product.formats.map((f) => (
              <li key={f.id} className="flex gap-2 text-ash"><span aria-hidden="true" className="text-lime">–</span>{t.models.formats[f.id] ?? f.label}</li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-ash/80">{t.models.formatsNote}</p>
        </div>
        <div className={`mt-6 rounded-xl border px-4 py-3 ${isOffer ? "border-lime/50 bg-lime/[0.07]" : "border-line bg-midnight/60"}`} data-testid="price">
          {isOffer ? (
            <>
              <p className="text-lg font-extrabold text-lime">{t.models.pairPrice(`${OFFER.price} ${t.offer.currency}`)}</p>
              <p className="mt-0.5 text-base font-bold text-white" data-testid="price-support">{t.models.withSupport(`${OFFER.price + PRICING.standardSupportExtra} ${t.offer.currency}`)}</p>
              <p className="mt-0.5 text-sm text-ash">{t.models.pairNote}</p>
            </>
          ) : (
            <p className="text-lg font-extrabold text-white">{price ? t.models.priceFrom(price) : t.models.priceOnQuote}</p>
          )}
        </div>
        <div className="mt-6 sm:mt-auto sm:pt-6">
          <Cta href={whatsappUrl(t.whatsapp.model(copy.name))} id={`model_order_${product.id}`} onClick={select} className="w-full">{t.order}</Cta>
        </div>
      </div>
      </div>
    </m.article>
  );
}
