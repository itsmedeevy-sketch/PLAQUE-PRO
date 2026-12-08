import { test } from "node:test";
import assert from "node:assert/strict";
import { PRICING, OFFER } from "../lib/config.ts";
import { OFFER_CHOICES, buildConfigMessage, computeQuote } from "../lib/pricing.ts";
import { DICTS, getDict } from "../lib/i18n.ts";

const allText = () => JSON.stringify(DICTS, (_k, v) => (typeof v === "function" ? String(v("X")) : v));

test("trois offres seulement : plaques 283, supports 87, les deux 370", () => {
  assert.equal(PRICING.plates, 283);
  assert.equal(PRICING.supports, 87);
  assert.equal(OFFER.price, 283);
  assert.deepEqual([...OFFER_CHOICES], ["plates", "supports", "both"]);
  assert.deepEqual(computeQuote("plates"), { plates: 283, supports: null, total: 283 });
  assert.deepEqual(computeQuote("supports"), { plates: null, supports: 87, total: 87 });
  assert.deepEqual(computeQuote("both"), { plates: 283, supports: 87, total: 370 });
});

test("anciens prix et ancien vocabulaire absents des textes", () => {
  const all = allText();
  assert.ok(!/\b299\b/.test(all) && !/\b88\b/.test(all) && !/\b371\b/.test(all));
  assert.ok(!/support standard|supports standard|personnalis|sur mesure|sur-mesure|marque|logo|prénom|حوامل عادية|مخصص|حسب الطلب/i.test(all), "vocabulaire de personnalisation");
});

test("nom commercial et mention discrète, FR et AR, sans promesse de certification", () => {
  assert.equal(getDict("fr").german.name, "Support de plaque allemande");
  assert.equal(getDict("fr").german.mention, "ORIGINAL ALLEMANDE");
  assert.match(getDict("ar").german.mention, /ORIGINAL ALLEMANDE/);
  assert.match(getDict("ar").german.name, /ألماني/);
  const all = allText();
  assert.ok(!/certifi|authentique|garanti|vérifié.{0,20}origine|شهادة|مصدّق|موثّق/i.test(all));
});

test("messages WhatsApp : bon choix et prix exact (FR)", () => {
  const p = buildConfigMessage("fr", "plates");
  assert.match(p, /Offre : Paire de plaques\n/);
  assert.match(p, /Paire de plaques \(avant \+ arrière\) : 283 DH/);
  assert.match(p, /Total : 283 DH/);
  assert.ok(!/support/i.test(p));
  const s = buildConfigMessage("fr", "supports");
  assert.match(s, /Paire de supports de plaque allemande \(ORIGINAL ALLEMANDE\) : 87 DH/);
  assert.match(s, /Total : 87 DH/);
  assert.ok(!/283/.test(s));
  const b = buildConfigMessage("fr", "both");
  assert.match(b, /283 DH/);
  assert.match(b, /87 DH/);
  assert.match(b, /Total : 370 DH/);
  for (const m of [p, s, b]) assert.match(m, /Livraison gratuite\. À Casablanca : installation également gratuite, incluse dans le prix\./);
});

test("messages WhatsApp : version arabe", () => {
  assert.match(buildConfigMessage("ar", "plates"), /المجموع : 283 درهم/);
  assert.match(buildConfigMessage("ar", "supports"), /المجموع : 87 درهم/);
  const b = buildConfigMessage("ar", "both");
  assert.match(b, /المجموع : 370 درهم/);
  assert.match(b, /ORIGINAL ALLEMANDE/);
});

test("les prix sont toujours exprimés par paire complète (FR et AR)", () => {
  for (const [lang, w] of [["fr", /paire/i], ["ar", /زوج/]] as const) {
    const t = getDict(lang);
    for (const k of OFFER_CHOICES) {
      assert.match(t.config.options[k].name, w, `${lang} option ${k}`);
      assert.match(t.config.priceDetail[k], w, `${lang} prix ${k}`);
    }
    for (const l of [t.config.lines.plates, t.config.lines.supports, t.whatsapp.config.platesLabel, t.whatsapp.config.supportsLabel, t.offer.withSupport, t.offer.supportsNote, t.models.withSupport("X"), t.german.pairName]) assert.match(l, w, `${lang} ${l}`);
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
