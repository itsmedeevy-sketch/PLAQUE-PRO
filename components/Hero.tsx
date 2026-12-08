"use client";
import { useRef } from "react";
import { m, useScroll, useTransform } from "framer-motion";
import { getDict, homePath, type Lang } from "@/lib/i18n";
import { waMessages, whatsappUrl } from "@/lib/whatsapp";
import Cta from "./Cta";
import HeroVideo from "./HeroVideo";
import { IconCheck } from "./Icons";
import { useParallaxAmount } from "./motion/useParallax";

export default function Hero({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  const home = homePath(lang);
  const stage = useRef<HTMLDivElement>(null);
  const amount = useParallaxAmount(60, 0);
  const { scrollYProgress } = useScroll({ target: stage, offset: ["start start", "end start"] });
  const yMedia = useTransform(scrollYProgress, [0, 1], [0, amount * 0.6]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, amount ? 1.06 : 1]);
  const yText = useTransform(scrollYProgress, [0, 1], [0, amount * 0.5]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section id="accueil" aria-labelledby="hero-title" className="relative isolate bg-midnight">
      {/* Scène : bande 16:10 sur mobile/tablette (la plaque reste entière à chaque plan), plein écran dès 1024 px */}
      <div ref={stage} className="relative overflow-hidden lg:h-[100svh] lg:min-h-[620px]">
        <m.div
          data-testid="hero-visual"
          style={{ y: yMedia, scale }}
          className="relative mt-[4.5rem] aspect-[16/10] w-full [mask-image:linear-gradient(to_bottom,#000_74%,transparent)] lg:absolute lg:inset-0 lg:mt-0 lg:aspect-auto lg:[mask-image:none]"
        >
          <HeroVideo pauseLabel={t.hero.videoPause} playLabel={t.hero.videoPlay} />
        </m.div>

        <div className="relative z-10 -mt-10 sm:-mt-14 lg:absolute lg:inset-x-0 lg:bottom-0 lg:mt-0">
          <m.div style={{ y: yText, opacity: fade }} className="container-x pb-10 lg:pb-12">
            <div className="min-w-0 lg:max-w-[780px]">
              <p style={{ "--d": "0s" } as React.CSSProperties} className="rise hero-eyebrow eyebrow mb-4 hidden items-center gap-3 sm:inline-flex">
                <span aria-hidden="true" className="h-px w-8 shrink-0 bg-lime" />{t.hero.eyebrow}
              </p>
              <h1 id="hero-title" className="text-[1.85rem] min-[360px]:text-[2.2rem] font-extrabold leading-[1.04] tracking-[-0.035em] min-[400px]:text-[2.6rem] sm:text-6xl lg:text-[3.4rem] xl:text-[4rem]">
                <span className="block overflow-hidden pb-[0.08em]">
                  <span style={{ "--d": "0.02s" } as React.CSSProperties} className="line-up block">{t.hero.titleLead}</span>
                </span>{" "}
                <span className="block overflow-hidden pb-[0.08em]">
                  <span style={{ "--d": "0.12s" } as React.CSSProperties} className="line-up block text-lime">{t.hero.titleAccent}</span>
                </span>
              </h1>
              <p style={{ "--d": "0.2s" } as React.CSSProperties} className="rise hero-sub mt-5 max-w-xl text-lg leading-relaxed text-ash sm:text-xl lg:max-w-2xl">{t.hero.text}</p>
              <div style={{ "--d": "0.32s" } as React.CSSProperties} className="rise mt-7 flex flex-col gap-3 sm:flex-row">
                <Cta href={whatsappUrl(waMessages(lang).offer)} id="hero_primary" className="sm:min-w-[15rem]">{t.hero.primary}</Cta>
                <Cta href={`${home}#configurateur`} id="hero_offers" variant="outline">{t.hero.secondary}</Cta>
              </div>
              <p style={{ "--d": "0.42s" } as React.CSSProperties} data-testid="hero-support" className="rise mt-4 flex items-center gap-2 text-[0.95rem] font-semibold text-white/90">
                <IconCheck className="shrink-0 text-lime" width={18} height={18} />{t.hero.support}
              </p>
            </div>
          </m.div>
        </div>
      </div>

      <ul style={{ "--d": "0.5s" } as React.CSSProperties} className="rise container-x relative z-10 grid gap-3 border-t border-line py-6 text-base font-semibold sm:grid-cols-3 sm:gap-6">
        {t.hero.points.map((p) => (
          <li key={p} className="flex items-start gap-3"><IconCheck className="mt-0.5 shrink-0 text-lime" />{p}</li>
        ))}
      </ul>
    </section>
  );
}
