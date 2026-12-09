"use client";
import { waMessages, whatsappUrl } from "@/lib/whatsapp";
import { useI18n } from "./I18n";
import { track } from "@/lib/analytics";
import { REF_KEY, withRef } from "@/lib/attribution";
import { IconWhatsApp } from "./Icons";

export default function WhatsAppFloat() {
  const { lang, t } = useI18n();
  return (
    <a
      href={whatsappUrl(waMessages(lang).general)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => {
        track("whatsapp_click", { cta: "floating" });
        try { e.currentTarget.href = withRef(e.currentTarget.href, sessionStorage.getItem(REF_KEY) ?? "", t.whatsapp.refLabel); } catch { /* lien d'origine conservé */ }
      }}
      aria-label={t.whatsapp.floatAria}
      className="fixed bottom-5 end-5 z-40 grid h-14 w-14 place-items-center rounded-full border-2 border-white bg-[#25D366] text-white shadow-[0_10px_30px_-8px_rgba(0,0,0,0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_30px_-2px_rgba(199,243,107,0.8)] active:scale-95 sm:bottom-7 sm:end-7"
    >
      <IconWhatsApp width={32} height={32} />
    </a>
  );
}
