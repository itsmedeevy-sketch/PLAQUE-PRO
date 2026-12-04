"use client";
import { useEffect, useId, useState, type FormEvent } from "react";
import { COMPANY_TYPES, validateQuote, type FieldErrors, type QuoteInput, type QuoteKind } from "@/lib/validate";
import { waMessages, whatsappUrl } from "@/lib/whatsapp";
import { useI18n } from "./I18n";
import { track } from "@/lib/analytics";
import Cta from "./Cta";
import { IconAlert } from "./Icons";

const EMPTY: QuoteInput = { kind: "devis", company: "", contactName: "", companyType: "", phone: "", email: "", city: "", vehicles: "", message: "", consent: false, website: "" };

type Status = "idle" | "sending" | "success" | "error";

const field = "w-full rounded-xl border border-white/15 bg-midnight px-4 py-3.5 text-base text-white transition-colors duration-200 placeholder:text-white/35 hover:border-white/30 focus:border-lime focus:outline-none focus:ring-2 focus:ring-lime/30 aria-[invalid=true]:border-[#ff9b8f] aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-[#ff9b8f]/25";

export default function ProForm() {
  const { lang, t } = useI18n();
  const f = t.form;
  const uid = useId();
  const [data, setData] = useState<QuoteInput>(EMPTY);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");

  // Un clic sur « Demander un devis » d'un modèle pré-remplit la demande (sans écraser le texte déjà saisi).
  useEffect(() => {
    const on = (e: Event) => {
      const name = (e as CustomEvent<string>).detail;
      setData((d) => (d.message.trim() ? d : { ...d, kind: "devis", message: f.prefill(name) }));
    };
    window.addEventListener("pf:select-model", on);
    return () => window.removeEventListener("pf:select-model", on);
  }, [f]);

  const set = <K extends keyof QuoteInput>(k: K, v: QuoteInput[K]) => setData((d) => ({ ...d, [k]: v }));
  const setKind = (k: QuoteKind) => {
    set("kind", k);
    setErrors({});
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const errs = validateQuote(data, f.validation);
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }
    setStatus("sending");
    setServerError("");
    track("quote_submit", { kind: data.kind });
    try {
      const res = await fetch("/api/quote", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...data, lang }) });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        setStatus("success");
        track("quote_success", { kind: data.kind });
        setData(EMPTY);
        return;
      }
      // Les messages serveur sont en français : on réaffiche les erreurs de champ dans la langue du visiteur.
      if (json.errors) setErrors(validateQuote(data, f.validation));
      setServerError(
        res.status === 429 ? f.errors.rate : res.status === 503 ? f.errors.notConnected : res.status === 502 ? f.errors.failed : f.errors.generic,
      );
      setStatus("error");
      track("quote_error", { kind: data.kind, status: res.status });
    } catch {
      setServerError(f.errors.network);
      setStatus("error");
      track("quote_error", { kind: data.kind, status: 0 });
    }
  }

  if (status === "success")
    return (
      <div role="status" className="rounded-3xl border border-lime/40 bg-graphite-2 p-8">
        <p className="eyebrow mb-3">{f.success.eyebrow}</p>
        <svg width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden="true" className="mb-4"><circle cx="22" cy="22" r="20" stroke="#C7F36B" strokeWidth="2" /><path className="check-draw" d="M13 23l6 6 12-13" stroke="#C7F36B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
        <h3 className="text-2xl font-extrabold">{f.success.title}</h3>
        <p className="mt-3 text-ash">{f.success.text}</p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-6 text-base font-bold text-lime underline underline-offset-4">{f.success.again}</button>
      </div>
    );

  const err = (k: keyof QuoteInput) => (errors[k] ? <p id={`${uid}-${k}-err`} className="mt-1.5 flex items-start gap-1.5 text-sm font-bold text-[#ffb3a8]"><IconAlert className="mt-0.5 shrink-0" />{errors[k]}</p> : null);
  const aria = (k: keyof QuoteInput) => ({ id: `${uid}-${k}`, "aria-invalid": errors[k] ? true : undefined, "aria-describedby": errors[k] ? `${uid}-${k}-err` : undefined });

  return (
    <form onSubmit={onSubmit} noValidate className="min-w-0 rounded-3xl border border-line bg-graphite-2 p-5 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.8)] sm:p-8" aria-label={f.aria}>
      <div role="tablist" aria-label={f.tabsAria} className="mb-8 grid grid-cols-2 gap-1 rounded-full border border-line bg-midnight p-1">
        {(["devis", "partenariat"] as const).map((k) => (
          <button
            key={k}
            type="button"
            role="tab"
            aria-selected={data.kind === k}
            onClick={() => setKind(k)}
            className={`rounded-full px-3 py-3 text-[0.95rem] font-bold transition-all duration-300 ${data.kind === k ? "bg-lime text-midnight shadow-[0_0_24px_-6px_rgba(199,243,107,0.8)]" : "text-ash hover:text-white"}`}
          >
            {k === "devis" ? f.tabQuote : f.tabPartner}
          </button>
        ))}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-company`} className="mb-2 block text-base font-bold">{f.company}</label>
          <input {...aria("company")} className={field} autoComplete="organization" value={data.company} onChange={(e) => set("company", e.target.value)} placeholder={f.companyPh} />
          {err("company")}
        </div>
        <div>
          <label htmlFor={`${uid}-companyType`} className="mb-2 block text-base font-bold">{f.activity}</label>
          <select {...aria("companyType")} className={field} value={data.companyType} onChange={(e) => set("companyType", e.target.value)}>
            <option value="">{f.choose}</option>
            {COMPANY_TYPES.map((c) => <option key={c} value={c}>{f.companyTypes[c] ?? c}</option>)}
          </select>
          {err("companyType")}
        </div>
        <div>
          <label htmlFor={`${uid}-contactName`} className="mb-2 block text-base font-bold">{f.name}</label>
          <input {...aria("contactName")} className={field} autoComplete="name" value={data.contactName} onChange={(e) => set("contactName", e.target.value)} />
          {err("contactName")}
        </div>
        <div>
          <label htmlFor={`${uid}-city`} className="mb-2 block text-base font-bold">{f.city}</label>
          <input {...aria("city")} className={field} autoComplete="address-level2" value={data.city} onChange={(e) => set("city", e.target.value)} />
          {err("city")}
        </div>
        <div>
          <label htmlFor={`${uid}-phone`} className="mb-2 block text-base font-bold">{f.phone}</label>
          <input {...aria("phone")} className={field} dir="ltr" type="tel" inputMode="tel" autoComplete="tel" value={data.phone} onChange={(e) => set("phone", e.target.value)} placeholder="+212 …" />
          {err("phone")}
        </div>
        <div>
          <label htmlFor={`${uid}-email`} className="mb-2 block text-base font-bold">{f.email}</label>
          <input {...aria("email")} className={field} dir="ltr" type="email" autoComplete="email" value={data.email} onChange={(e) => set("email", e.target.value)} />
          {err("email")}
        </div>
        {data.kind === "devis" && (
          <div className="sm:col-span-2">
            <label htmlFor={`${uid}-vehicles`} className="mb-2 block text-base font-bold">{f.vehicles}</label>
            <input {...aria("vehicles")} className={field} inputMode="numeric" value={data.vehicles} onChange={(e) => set("vehicles", e.target.value)} placeholder={f.vehiclesPh} />
            {err("vehicles")}
          </div>
        )}
        <div className="sm:col-span-2">
          <label htmlFor={`${uid}-message`} className="mb-2 block text-base font-bold">{data.kind === "devis" ? f.needQuote : f.needPartner}</label>
          <textarea {...aria("message")} className={`${field} min-h-[110px] resize-y`} maxLength={1500} value={data.message} onChange={(e) => set("message", e.target.value)} />
          {err("message")}
          <p className="mt-2 text-sm text-ash">{f.sensitive}</p>
        </div>
        {/* Honeypot anti-robots : invisible et hors tabulation */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label>Site web<input tabIndex={-1} autoComplete="off" value={data.website} onChange={(e) => set("website", e.target.value)} /></label>
        </div>
      </div>

      <div className="mt-6">
        <label className="flex cursor-pointer items-start gap-3 text-sm text-white/85">
          <input {...aria("consent")} type="checkbox" checked={data.consent} onChange={(e) => set("consent", e.target.checked)} className="mt-1 h-4 w-4 shrink-0 accent-[#C7F36B]" />
          <span>
            {f.consentBefore}
            <a href="/confidentialite" target="_blank" className="font-bold text-lime underline underline-offset-2">{f.consentLink}</a>{f.consentAfter}
          </span>
        </label>
        {err("consent")}
      </div>

      {serverError && (
        <div role="alert" className="mt-5 flex gap-2 rounded-xl border border-[#ff9b8f]/50 bg-[#ff9b8f]/10 p-4 text-sm font-bold text-[#ffc2ba]">
          <IconAlert className="mt-0.5 shrink-0" />{serverError}
        </div>
      )}

      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button type="submit" disabled={status === "sending"} className="btn-shine relative inline-flex min-h-[3.25rem] items-center justify-center gap-2.5 overflow-hidden rounded-full border-2 border-lime bg-lime px-7 py-3.5 text-base font-bold text-midnight transition-all duration-300 hover:border-white hover:bg-white active:scale-[0.97] disabled:opacity-70">
          {status === "sending" && <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-midnight/30 border-t-midnight" />}<span className="relative">{status === "sending" ? f.sending : data.kind === "devis" ? f.submitQuote : f.submitPartner}</span>
        </button>
        <Cta href={whatsappUrl(waMessages(lang).pro)} id="pro_form_whatsapp" variant="outline">{f.whatsappAlt}</Cta>
      </div>
    </form>
  );
}
