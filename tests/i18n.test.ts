import { test } from "node:test";
import assert from "node:assert/strict";
import { DICTS, getDict, homePath, isLang } from "../lib/i18n.ts";
import { PRODUCTS } from "../lib/catalog.ts";
import { COMPANY_TYPES, validateQuote, type QuoteInput } from "../lib/validate.ts";
import { getFaq } from "../lib/faq.ts";

const fr = DICTS.fr;
const ar = DICTS.ar;

/** Parcourt deux objets : mêmes clés, mêmes types, mêmes longueurs de tableaux. */
function sameShape(a: unknown, b: unknown, path = ""): string[] {
  const out: string[] = [];
  if (typeof a !== typeof b) return [`${path}: type ${typeof a} ≠ ${typeof b}`];
  if (Array.isArray(a)) {
    if (!Array.isArray(b) || a.length !== b.length) return [`${path}: longueur de tableau différente`];
    a.forEach((v, i) => out.push(...sameShape(v, (b as unknown[])[i], `${path}[${i}]`)));
  } else if (a && typeof a === "object") {
    const ka = Object.keys(a).sort().join(), kb = Object.keys(b as object).sort().join();
    if (ka !== kb) return [`${path}: clés différentes (${ka} / ${kb})`];
    for (const k of Object.keys(a)) out.push(...sameShape((a as Record<string, unknown>)[k], (b as Record<string, unknown>)[k], `${path}.${k}`));
  }
  return out;
}

function strings(o: unknown, path = ""): [string, string][] {
  if (typeof o === "string") return [[path, o]];
  if (Array.isArray(o)) return o.flatMap((v, i) => strings(v, `${path}[${i}]`));
  if (o && typeof o === "object") return Object.entries(o).flatMap(([k, v]) => strings(v, `${path}.${k}`));
  return [];
}

test("l'arabe a exactement la même structure que le français", () => assert.deepEqual(sameShape(fr, ar), []));
test("aucun texte vide (fr et ar)", () => {
  for (const [lang, d] of Object.entries(DICTS)) for (const [p, s] of strings(d)) if (p.endsWith("Rest") || p.endsWith("After") || p.endsWith("Before")) continue; else assert.ok(s.trim().length > 0, `${lang}${p} vide`);
});
const AR_SCRIPT = /[؀-ۿ]/;
const ALLOWED_LATIN = /^(ar|PLAQUE PRO.*|.*PLAQUE PRO.*|ar_MA|fr_MA|fr)$/;
test("tout texte arabe visible contient de l'arabe (pas de français oublié)", () => {
  for (const [p, s] of strings(ar)) {
    if (p === ".htmlLang" || p === ".ogLocale" || p.startsWith(".form.companyTypes")) continue;
    if (ALLOWED_LATIN.test(s) && !AR_SCRIPT.test(s)) continue;
    assert.ok(AR_SCRIPT.test(s), `ar${p} sans caractère arabe : ${s}`);
  }
});
test("l'arabe ne recopie aucune phrase française", () => {
  const frSet = new Set(strings(fr).map(([, s]) => s).filter((s) => s.length > 6));
  for (const [p, s] of strings(ar)) assert.ok(!frSet.has(s), `ar${p} identique au français`);
});
test("catalogue : produits et formats traduits", () => {
  for (const p of PRODUCTS) {
    for (const d of [fr, ar]) {
      assert.ok(d.models.products[p.id].name, p.id);
      for (const f of p.formats) assert.ok(d.models.formats[f.id], `format ${f.id}`);
    }
  }
});
test("types d'activité : valeurs API conservées, libellés arabes", () => {
  for (const c of COMPANY_TYPES) { assert.ok(fr.form.companyTypes[c]); assert.ok(AR_SCRIPT.test(ar.form.companyTypes[c])); }
});
test("navigation, légal, étapes, FAQ", () => {
  assert.equal(ar.nav.length, 6); assert.equal(ar.footer.legal.length, 3); assert.equal(ar.steps.items.length, 3);
  assert.equal(getFaq("fr").length, 8); assert.equal(getFaq("ar").length, 8);
});
test("FAQ : seuls les prix confirmés (283, 370, +87) apparaissent, aucun délai chiffré inventé", () => {
  for (const l of ["fr", "ar"] as const) {
    const t = getFaq(l).map((f) => f.a).join(" ");
    for (const m of t.matchAll(/(\d[\d\s.,]*)\s?(MAD|DH|dirham|درهم)/gi)) assert.ok(["283", "370", "87"].includes(m[1].trim().replace(/^\+/, "")), `prix inattendu ${m[1]}`);
    assert.ok(!/\d+\s?(heures|jours|ساعة|أيام)/i.test(t));
  }
});
test("messages WhatsApp : aucune donnée perso, marque présente", () => {
  for (const d of [fr, ar]) for (const m of [d.whatsapp.general, d.whatsapp.final, d.whatsapp.pro, d.whatsapp.model("X")]) { assert.ok(m.includes("PLAQUE PRO")); assert.ok(!/\d{5}/.test(m)); }
});
test("validation arabe : mêmes règles, messages arabes", () => {
  const bad: QuoteInput = { kind: "devis", company: "", contactName: "", companyType: "", phone: "x", email: "", city: "", vehicles: "", message: "ma CIN AB123456", consent: false };
  const e = validateQuote(bad, ar.form.validation);
  assert.deepEqual(Object.keys(e).sort(), Object.keys(validateQuote(bad)).sort());
  for (const m of Object.values(e)) assert.ok(AR_SCRIPT.test(m as string));
  assert.equal(e.message, ar.form.validation.sensitive);
});
test("langues et chemins", () => { assert.equal(homePath("fr"), "/"); assert.equal(homePath("ar"), "/ar"); assert.ok(isLang("ar")); assert.ok(!isLang("en")); assert.equal(getDict("ar").htmlLang, "ar"); });

// ───────────── Offre confirmée : 283 DH la paire (Casablanca) ─────────────
import { OFFER, LOGISTICS } from "../lib/config.ts";

const CLAIMS = /offert|garanti|sans frais|à vie|illimit|ضمان|بدون مصاريف/i;

test("offre : 283 DH, une seule source de vérité", () => {
  assert.equal(OFFER.price, 283);
  assert.equal(OFFER.currency, "DH");
  for (const d of [fr, ar]) {
    assert.ok(d.hero.primary.includes("283"));
    assert.ok(d.offer.casaText.includes("283"));
    assert.ok(d.whatsapp.offer.includes("283"));
  }
});
test("hero : libellés et message WhatsApp exacts (FR)", () => {
  assert.equal(fr.hero.primary, "Commander ma paire — 283 DH");
  assert.equal(fr.hero.support, "À Casablanca : livraison et installation gratuites. Hors Casablanca : livraison gratuite.");
  assert.equal(fr.whatsapp.offer, "Bonjour PLAQUE PRO, je souhaite commander une paire de plaques marocaines à 283 DH avec livraison et installation gratuites à Casablanca.");
});
test("offre : contenu inclus = exactement les 4 éléments confirmés", () => {
  assert.deepEqual(fr.offer.items, ["1 plaque d'immatriculation marocaine avant", "1 plaque d'immatriculation marocaine arrière", "Livraison à l'adresse du client à Casablanca", "Installation professionnelle"]);
  assert.equal(ar.offer.items.length, 4);
  assert.ok(fr.offer.items[2].includes("Casablanca") && ar.offer.items[2].includes("الدار البيضاء"));
});
test("hors Casablanca : livraison gratuite seulement, l'installation n'est JAMAIS mentionnée", () => {
  const INSTALL = /install|pose\b|montage|تركيب/i;
  for (const [lang, d] of [["fr", fr], ["ar", ar]] as const) {
    assert.ok(!INSTALL.test(d.offer.outsideText), `outsideText ${lang}`);
    assert.ok(!INSTALL.test(d.whatsapp.outside), `whatsapp.outside ${lang}`);
    assert.ok(!INSTALL.test(d.offer.ctaOutside), `ctaOutside ${lang}`);
    assert.ok(!INSTALL.test(d.offer.outsideTitle), `outsideTitle ${lang}`);
    assert.ok(/gratuit|مجاني/.test(d.offer.outsideText) && /gratuit|مجاني/.test(d.whatsapp.outside), `gratuit ${lang}`);
    // toute phrase qui parle de « hors / خارج Casablanca » ne contient aucune mention d'installation
    const outsideRe = lang === "fr" ? /Hors Casablanca[^.]*\./gi : /خارج الدار البيضاء[^.]*\./g;
    for (const [p, t] of strings(d)) for (const m of t.matchAll(outsideRe)) assert.ok(!INSTALL.test(m[0]), `${lang}${p} : ${m[0]}`);
  }
  assert.equal(fr.offer.outsideText, "Livraison gratuite également.");
});
test("Casablanca : livraison ET installation gratuites, incluses dans le prix", () => {
  assert.match(fr.offer.casaText, /livraison et installation gratuites, incluses dans le prix/);
  assert.match(ar.offer.casaText, /التوصيل والتركيب مجانيان ومشمولان في الثمن/);
});

test("aucune promesse non confirmée dans les textes de l'offre, de la FAQ et des étapes", () => {
  for (const d of [fr, ar]) for (const [p, s] of strings({ o: d.offer, h: d.hero, f: d.faq, st: d.steps, m: d.models, w: d.whatsapp })) assert.ok(!CLAIMS.test(s), `${p} : ${s}`);
});
test("FAQ tarifs et livraison : limite Casablanca explicite, hors Casablanca → contact", () => {
  for (const [lang, d] of [["fr", fr], ["ar", ar]] as const) {
    const faq = getFaq(lang);
    const city = lang === "fr" ? /Hors Casablanca, la livraison est également gratuite\./ : /خارج الدار البيضاء، التوصيل مجاني أيضًا\./;
    assert.ok(faq[3].a.includes("283") && city.test(faq[3].a), `tarifs ${lang}`);
    assert.ok(city.test(faq[5].a), `ville ${lang}`);
    assert.ok(!/retrait|pose|الاستلام|التركيب أو/i.test(faq[5].a.replace(/التركيب الاحترافي/g, "")), `retrait non confirmé ${lang}`);
  }
});
test("livraison : confirmée pour Casablanca seulement, retrait non confirmé", () => {
  assert.equal(LOGISTICS.pickup.confirmed, false);
  assert.equal(LOGISTICS.delivery.confirmed, true);
  assert.ok(LOGISTICS.delivery.details.fr.startsWith("Casablanca :") && LOGISTICS.delivery.details.fr.endsWith("Hors Casablanca : livraison gratuite."));
  assert.ok(LOGISTICS.delivery.details.ar.endsWith("خارج الدار البيضاء: التوصيل مجاني."));
});
test("navigation : « Tarif » ajouté, 6 liens dans les deux langues", () => { assert.equal(fr.nav.length, 6); assert.equal(ar.nav.length, 6); assert.equal(fr.nav[1], "Tarif"); });

test("WhatsApp : numéro officiel et messages préremplis FR/AR", async () => {
  const { SITE } = await import("../lib/config.ts");
  assert.equal(SITE.whatsappNumber, "212600989109");
  assert.equal(getDict("fr").whatsapp.general, "Bonjour PLAQUE PRO, je souhaite commander mes plaques d'immatriculation.");
  assert.equal(getDict("ar").whatsapp.general, "السلام عليكم PLAQUE PRO، بغيت نطلب لوحات الترقيم ديالي.");
});

test("positionnement : aucun texte ne parle de devis, partenaire ou intermédiaire", () => {
  for (const lang of ["fr", "ar"] as const) {
    const s = JSON.stringify(getDict(lang));
    assert.ok(!/devis|partenaire|prestataire|interm[ée]diaire|عرض سعر|شريك|وسيط/i.test(s), lang);
  }
  assert.equal(getDict("fr").order, "Commander");
});

// ───────────── Catalogue : motos et utilitaires supprimés ─────────────
test("catalogue : uniquement les plaques automobiles (ni motos ni utilitaires)", () => {
  assert.deepEqual(PRODUCTS.map((p) => p.id), ["auto"]);
  for (const lang of ["fr", "ar"] as const) {
    assert.deepEqual(Object.keys(getDict(lang).models.products), ["auto"]);
    assert.ok(!Object.keys(getDict(lang).models.formats).some((k) => /moto|util/.test(k)));
  }
  assert.ok(!/Plaques motos|Véhicules utilitaires|لوحات الدراجات|المركبات النفعية/.test(JSON.stringify([fr.models, ar.models, fr.hero, ar.hero])));
});
