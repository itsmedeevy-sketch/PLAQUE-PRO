"use client";
import { getFaq } from "@/lib/faq";
import { track } from "@/lib/analytics";
import { useI18n } from "./I18n";
import { IconPlus } from "./Icons";
import Reveal from "./motion/Reveal";

export default function Faq() {
  const { lang, t } = useI18n();
  const items = getFaq(lang);
  return (
    <section id="faq" className="section section-edge bg-midnight" aria-labelledby="faq-title">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.7fr]">
        <Reveal>
          <h2 id="faq-title" className="text-h2 font-extrabold">{t.faq.title}</h2>
          <p className="mt-4 text-xl text-ash">{t.faq.intro}</p>
        </Reveal>
        <Reveal delay={0.1} className="border-t border-line">
          {items.map((f, i) => (
            <details key={f.q} name="faq" className="group border-b border-line transition-colors open:bg-graphite/50" onToggle={(e) => (e.currentTarget as HTMLDetailsElement).open && track("faq_open", { question: i + 1 })}>
              <summary className="flex min-h-[4rem] cursor-pointer items-center justify-between gap-6 px-2 py-5 text-lg font-bold transition-colors hover:text-lime sm:px-4">
                <h3>{f.q}</h3>
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/20 text-lime transition-all duration-300 group-open:rotate-180 group-open:border-lime group-open:bg-lime group-open:text-midnight group-hover:border-lime"><IconPlus width={20} height={20} /></span>
              </summary>
              <p className="max-w-2xl px-2 pb-6 text-ash sm:px-4">{f.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
