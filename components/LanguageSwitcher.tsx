"use client";
import { useI18n } from "./I18n";

/** FR | العربية — liens réels vers « / » et « /ar » (la section courante est conservée). */
export default function LanguageSwitcher() {
  const { lang, t } = useI18n();
  const items = [
    { code: "fr", label: "FR", href: "/", hreflang: "fr" },
    { code: "ar", label: "العربية", href: "/ar", hreflang: "ar" },
  ] as const;
  return (
    <div role="group" aria-label={t.header.langAria} dir="ltr" className="inline-flex items-center rounded-full border border-[#20252B]/20 p-0.5 text-sm font-bold">
      {items.map((it) => {
        const current = lang === it.code;
        return (
          <a
            key={it.code}
            href={it.href}
            lang={it.hreflang}
            hrefLang={it.hreflang}
            aria-current={current ? "true" : undefined}
            onClick={(e) => {
              e.preventDefault();
              if (!current) window.location.href = it.href + window.location.hash;
            }}
            className={`inline-flex min-h-[2.25rem] items-center rounded-full px-2 text-[0.8rem] transition-colors min-[360px]:px-2.5 min-[360px]:text-sm min-[390px]:px-3 duration-200 ${current ? "bg-[#20252B] text-white" : "text-[#20252B]/75 hover:text-[#20252B]"}`}
          >
            {it.label}
          </a>
        );
      })}
    </div>
  );
}
