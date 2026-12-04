import { NextResponse } from "next/server";
import { validateQuote, type QuoteInput } from "@/lib/validate";

export const runtime = "nodejs";

// Limiteur simple en mémoire (à remplacer par un store partagé en production multi-instances).
const hits = new Map<string, number[]>();
const WINDOW = 10 * 60_000;
const MAX = 5;

function limited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > MAX;
}

const str = (v: unknown, max = 300) => (typeof v === "string" ? v.slice(0, max) : "");

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip)) return NextResponse.json({ ok: false, error: "Trop de demandes. Réessayez plus tard." }, { status: 429 });

  let raw: Record<string, unknown>;
  try {
    const parsed: unknown = await req.json();
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) throw new Error("not an object");
    raw = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Requête invalide." }, { status: 400 });
  }

  // Honeypot : on répond « ok » pour ne rien révéler aux robots.
  if (str(raw.website)) return NextResponse.json({ ok: true });

  const input: QuoteInput = {
    kind: raw.kind === "partenariat" ? "partenariat" : "devis",
    company: str(raw.company, 120),
    contactName: str(raw.contactName, 120),
    companyType: str(raw.companyType, 60),
    phone: str(raw.phone, 30),
    email: str(raw.email, 160),
    city: str(raw.city, 80),
    vehicles: str(raw.vehicles, 60),
    message: str(raw.message, 1500),
    consent: raw.consent === true,
  };

  const errors = validateQuote(input);
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 422 });

  const hook = process.env.QUOTE_WEBHOOK_URL;
  if (!hook) {
    // Aucun stockage local : sans destination configurée, on le dit clairement plutôt que de perdre la demande.
    console.warn("[quote] QUOTE_WEBHOOK_URL non configuré — demande NON transmise.");
    return NextResponse.json(
      { ok: false, error: "Le service de demande n'est pas encore connecté. Utilisez WhatsApp pour nous joindre." },
      { status: 503 },
    );
  }

  try {
    const res = await fetch(hook, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...input, lang: raw.lang === "ar" ? "ar" : "fr", receivedAt: new Date().toISOString(), source: "plaque-pro-web" }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`webhook ${res.status}`);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[quote] webhook error", err instanceof Error ? err.message : err);
    return NextResponse.json({ ok: false, error: "Envoi impossible pour le moment. Utilisez WhatsApp." }, { status: 502 });
  }
}
