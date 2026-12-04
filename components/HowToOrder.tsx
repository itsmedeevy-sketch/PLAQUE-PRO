"use client";
import { useRef, useState } from "react";
import { m, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { LOGISTICS } from "@/lib/config";
import { getDict, type Lang } from "@/lib/i18n";
import { waMessages, whatsappUrl } from "@/lib/whatsapp";
import Cta from "./Cta";
import Reveal from "./motion/Reveal";

export default function HowToOrder({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  const L = t.steps.logistics;
  const listRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 80%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.min(t.steps.items.length - 1, Math.max(0, Math.floor(v * t.steps.items.length * 0.999)))));

  // On n'affiche que les modalités marquées « confirmées » ET renseignées.
  const pickup = LOGISTICS.pickup.confirmed ? LOGISTICS.pickup.details[lang] : "";
  const delivery = LOGISTICS.delivery.confirmed ? LOGISTICS.delivery.details[lang] : "";
  const zones = LOGISTICS.delivery.confirmed ? LOGISTICS.delivery.zones[lang] : [];
  const anyConfirmed = Boolean(pickup || delivery);

  return (
    <section id="commander" className="section section-edge bg-graphite" aria-labelledby="commander-title">
      <div className="container-x">
        <Reveal>
          <h2 id="commander-title" className="max-w-2xl text-h2 font-extrabold">{t.steps.title}</h2>
          <p className="mt-4 text-xl text-ash">{t.steps.intro}</p>
        </Reveal>

        <div className="relative mt-14">
          {/* ligne de progression pilotée par le scroll (verticale sur mobile, horizontale dès md) */}
          <div aria-hidden="true" className="absolute start-[1.6rem] top-2 h-[calc(100%-1rem)] w-px bg-white/15 md:start-0 md:end-0 md:top-[1.6rem] md:h-px md:w-full">
            <m.div className="h-full w-full origin-top bg-lime md:origin-left md:rtl:origin-right" style={{ scaleY: progress }} />
          </div>
          <div aria-hidden="true" className="absolute inset-x-0 top-[1.6rem] hidden h-px md:block">
            <m.div className="h-full w-full origin-left bg-lime rtl:origin-right" style={{ scaleX: progress }} />
          </div>
          <ol ref={listRef} className="relative grid gap-12 md:grid-cols-3 md:gap-8">
            {t.steps.items.map((s, i) => {
              const on = i <= active;
              return (
                <li key={s.title} className="relative ps-20 md:ps-0 md:pt-20">
                  <span aria-hidden="true" className={`absolute start-0 top-0 grid h-[3.2rem] w-[3.2rem] place-items-center rounded-full border-2 text-xl font-extrabold transition-all duration-500 ${on ? "border-lime bg-lime text-midnight shadow-[0_0_28px_-2px_rgba(199,243,107,0.7)]" : "border-white/20 bg-graphite text-ash"}`}>{i + 1}</span>
                  <m.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -12% 0px" }} transition={{ duration: 0.75, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}>
                    <h3 className="text-2xl font-extrabold tracking-tight"><span className="sr-only">{t.steps.stepWord} {i + 1} : </span>{s.title}</h3>
                    <p className="mt-3 text-ash">{s.text}</p>
                  </m.div>
                </li>
              );
            })}
          </ol>
        </div>

        <Reveal className="mt-14">
          <div className="rounded-3xl border border-line bg-midnight/60 p-6 sm:p-8" data-testid="logistics">
            <h3 className="text-xl font-extrabold">{L.title}</h3>
            {anyConfirmed ? (
              <dl className="mt-4 grid gap-4 sm:grid-cols-2">
                {pickup && (<div><dt className="font-bold text-lime">{L.pickup}</dt><dd className="mt-1 text-ash">{pickup}</dd></div>)}
                {delivery && (<div><dt className="font-bold text-lime">{L.delivery}</dt><dd className="mt-1 text-ash">{delivery}{zones.length > 0 && <> — {L.zones} : {zones.join(", ")}</>}</dd></div>)}
              </dl>
            ) : (
              <p className="mt-3 max-w-2xl text-ash">{L.pending}</p>
            )}
          </div>
          <div className="mt-10">
            <Cta href={whatsappUrl(waMessages(lang).general)} id="steps_order" className="w-full sm:w-auto sm:min-w-[14rem]">{t.order}</Cta>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
