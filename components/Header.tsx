"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { NAV_HREFS } from "@/lib/config";
import { waMessages, whatsappUrl } from "@/lib/whatsapp";
import { useI18n } from "./I18n";
import LanguageSwitcher from "./LanguageSwitcher";
import ScrollProgress from "./motion/ScrollProgress";
import Logo from "./Logo";
import Cta from "./Cta";
import { IconClose, IconMenu } from "./Icons";

export default function Header() {
  const { t, home, lang } = useI18n();
  const order = whatsappUrl(waMessages(lang).general);
  const link = (i: number) => `${home}${NAV_HREFS[i]}`;
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btn.current?.focus();
      }
    };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500 ${solid || open ? "border-zinc-200 bg-white shadow-[0_8px_30px_-18px_rgba(9,11,14,0.45)]" : "border-zinc-200 bg-white"}`}>
      <div className="container-x flex h-[4.5rem] items-center justify-between gap-2 !px-4 min-[360px]:!px-5 min-[390px]:gap-4">
        <Link href={home} aria-label={t.brandAria} className="inline-flex py-3" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav aria-label={t.header.navAria} className="hidden items-center gap-5 xl:gap-8 lg:flex">
          {t.nav.map((label, i) => (
            <Link key={NAV_HREFS[i]} href={link(i)} className="group relative py-2 text-[0.95rem] font-semibold text-[#20252B]/75 transition-colors hover:text-[#20252B]">
              {label}
              <span aria-hidden="true" className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 bg-[#B7F000] transition-transform duration-300 ease-out group-hover:scale-x-100 rtl:origin-right" />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 min-[390px]:gap-3">
          <LanguageSwitcher />
          <Cta href={order} id="header_order" className="hidden !min-h-[2.75rem] !px-5 !py-2 !text-[0.95rem] md:inline-flex lg:hidden xl:inline-flex">
            {t.order}
          </Cta>
          <button
            ref={btn}
            type="button"
            className="grid h-10 w-10 min-[360px]:h-11 min-[360px]:w-11 place-items-center rounded-full border border-[#20252B]/25 text-[#20252B] transition-colors hover:border-[#20252B] hover:bg-[#B7F000]/30 active:scale-95 lg:hidden"
            aria-label={open ? t.header.menuClose : t.header.menuOpen}
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <IconClose /> : <IconMenu />}
          </button>
        </div>
      </div>
      <ScrollProgress />

      <AnimatePresence>
        {open && (
          <m.nav
            id="menu-mobile"
            aria-label={t.header.mobileNavAria}
            className="absolute inset-x-0 top-full border-b border-zinc-200 bg-white text-[#20252B] shadow-[0_18px_40px_-20px_rgba(9,11,14,0.4)] lg:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <ul className="container-x py-2">
              {t.nav.map((label, i) => (
                <m.li key={NAV_HREFS[i]} className="border-b border-zinc-200 last:border-b-0" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 + i * 0.05 }}>
                  <Link href={link(i)} onClick={() => setOpen(false)} className="flex items-baseline gap-4 py-4 text-xl font-bold">
                    <span className="text-xs font-bold text-[#20252B]/50" aria-hidden="true">0{i + 1}</span>{label}
                  </Link>
                </m.li>
              ))}
            </ul>
            <div className="container-x pb-5">
              <Cta href={order} id="mobile_menu_order" className="w-full" onClick={() => setOpen(false)}>
                {t.order}
              </Cta>
            </div>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
