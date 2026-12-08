import { test } from "node:test";
import assert from "node:assert/strict";
import { PRICING, OFFER, NAV_HREFS } from "../lib/config.ts";
import { OFFER_CHOICES, buildConfigMessage, computeQuote, isTextValid, sanitizeText } from "../lib/pricing.ts";
import { DICTS, getDict } from "../lib/i18n.ts";

const allText = () => JSON.stringify(DICTS, (_k, v) => (typeof v === "function" ? String(v("X")) : v));

test("trois offres seulement : plaque seule 283, plaque + support 370, personnalisé 405", () => {
  assert.equal(OFFER.price, 283);
  assert.deepEqual([...OFFER_CHOICES], ["plates", "support", "custom"]);
  assert.deepEqual(computeQuote("plates"), { base: 283, baseKind: "plates", customFee: null, total: 283 });
  assert.deepEqual(computeQuote("support"), { base: 370, baseKind: "bundle", customFee: null, total: 370 });
  assert.deepEqual(computeQuote("custom"), { base: 370, baseKind: "bundle", customFee: 35, total: 405 });
  assert.equal(PRICING.customFee, 35);
});

test("aucun support vendu seul, aucun ancien prix, plus de section modèles", () => {
  const all = allText();
  assert.ok(!/\b(299|88|371|87)\b/.test(all), "ancien prix (dont 87 supports seuls)");
  assert.ok(!/supports? seuls?|حوامل وحدها|حامل وحده|support standard|sur mesure|plaque allemande|لوحة ألمانية|حوامل لوحة ألمانية/i.test(all), "ancien vocabulaire");
  assert.ok(![...NAV_HREFS].includes("#modeles" as never));
  assert.ok(!/Nos modèles|نماذج اللوحات/.test(all));
});

test("support : nom principal et mention discrète séparés, jamais « allemande » sur la ligne du nom", () => {
  assert.equal(getDict("fr").german.name, "Support de plaque");
  assert.equal(getDict("fr").german.mention, "ORIGINAL ALLEMANDE");
  assert.match(getDict("ar").german.mention, /ORIGINAL ALLEMANDE/);
  assert.ok(!/allemande|ألماني/i.test(getDict("fr").german.name + getDict("ar").german.name));
  assert.ok(!/certifi|authentique|garanti|vérifié.{0,20}origine|شهادة|مصدّق|موثّق/i.test(allText()));
});

test("personnalisation : texte libre, nettoyé, jamais une immatriculation", () => {
  for (const ok of ["BMW", "Mercedes", "Dacia", "Karim", "Ben Salah", "Mercedes-Benz", "تويوتا", "Amine & Sara"]) assert.ok(isTextValid(ok), ok);
  for (const bad of ["", "A", "12345", "Kia 12345", "   "]) assert.ok(!isTextValid(bad), bad);
  assert.equal(sanitizeText("  <b>BMW</b> ").trim(), "bBMWb");
  assert.ok(sanitizeText("x".repeat(80)).length <= 24);
});

test("messages WhatsApp (FR) : offre, texte choisi et total exact", () => {
  const p = buildConfigMessage("fr", "plates");
  assert.match(p, /Offre : Plaque seule\n/);
  assert.match(p, /Paire de plaques \(avant \+ arrière\) : 283 DH/);
  assert.match(p, /Total : 283 DH/);
  assert.ok(!/support/i.test(p));
  const s = buildConfigMessage("fr", "support");
  assert.match(s, /Paire de plaques \+ paire de supports : 370 DH\nSupport de plaque\nORIGINAL ALLEMANDE/);
  assert.match(s, /Total : 370 DH/);
  assert.ok(!/personnalisation|texte/i.test(s));
  const c = buildConfigMessage("fr", "custom", "BMW");
  assert.match(c, /Offre : Plaque \+ support personnalisé/);
  assert.match(c, /Personnalisation des supports : \+35 DH/);
  assert.match(c, /Texte à inscrire sur les supports : « BMW »/);
  assert.match(c, /Total : 405 DH/);
  for (const m of [p, s, c]) assert.match(m, /Livraison gratuite\. À Casablanca : installation également gratuite, incluse dans le prix\./);
});

test("messages WhatsApp (AR)", () => {
  assert.match(buildConfigMessage("ar", "plates"), /المجموع : 283 درهم/);
  assert.match(buildConfigMessage("ar", "support"), /المجموع : 370 درهم/);
  const c = buildConfigMessage("ar", "custom", "Dacia");
  assert.match(c, /المجموع : 405 درهم/);
  assert.match(c, /« Dacia »/);
  assert.match(c, /ORIGINAL ALLEMANDE/);
});

test("les prix sont toujours exprimés par paire complète (FR et AR)", () => {
  for (const [lang, w] of [["fr", /paire/i], ["ar", /زوج/]] as const) {
    const t = getDict(lang);
    for (const k of OFFER_CHOICES) {
      assert.match(t.config.options[k].desc, w, `${lang} option ${k}`);
      assert.match(t.config.priceDetail[k], w, `${lang} prix ${k}`);
    }
    for (const l of [t.config.lines.plates, t.config.lines.bundle, t.whatsapp.config.platesLabel, t.whatsapp.config.bundleLabel, t.offer.withSupport, t.offer.supportsNote]) assert.match(l, w, `${lang} ${l}`);
    assert.match(t.faq.items[3].a, w);
  }
});

test("livraison et installation gratuites à Casablanca, livraison gratuite ailleurs (sans mention d'installation hors Casablanca)", () => {
  for (const lang of ["fr", "ar"] as const) {
    const t = getDict(lang);
    const casa = lang === "fr" ? /Casablanca : livraison et installation gratuites, incluses dans le prix, sans supplément\. Hors Casablanca : livraison gratuite\./ : /في الدار البيضاء: التوصيل والتركيب مجانيان ومشمولان في الثمن دون أي زيادة\. خارج الدار البيضاء: التوصيل مجاني\./;
    assert.match(t.config.delivery, casa);
    assert.match(t.whatsapp.config.deliveryLine, lang === "fr" ? /Livraison gratuite\. À Casablanca/ : /التوصيل مجاني\. في الدار البيضاء/);
    assert.match(t.faq.items[3].a, lang === "fr" ? /gratuites, incluses dans le prix, sans supplément\. Hors Casablanca, la livraison est également gratuite/ : /مجانيان ومشمولان في الثمن دون أي زيادة\. خارج الدار البيضاء، التوصيل مجاني أيضًا/);
  }
});
