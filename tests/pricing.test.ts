import { test } from "node:test";
import assert from "node:assert/strict";
import { PRICING, OFFER } from "../lib/config.ts";
import { BRANDS, buildConfigMessage, computeQuote, isBrandValid, sanitizeBrand } from "../lib/pricing.ts";
import { DICTS, getDict } from "../lib/i18n.ts";

test("tarifs de base : plaque 283, support standard +87, total 370", () => {
  assert.equal(PRICING.plate, 283);
  assert.equal(PRICING.standardSupportExtra, 87);
  assert.equal(OFFER.price, 283);
  assert.deepEqual(computeQuote({ support: "none" }), { plate: 283, supportExtra: null, total: 283, pending: false });
  assert.deepEqual(computeQuote({ support: "standard" }), { plate: 283, supportExtra: 87, total: 370, pending: false });
});

test("support personnalisé : aucun prix inventé tant que le tarif n'est pas validé", () => {
  assert.equal(PRICING.customSupportExtra, null);
  const q = computeQuote({ support: "custom" });
  assert.equal(q.total, null);
  assert.equal(q.supportExtra, null);
  assert.equal(q.pending, true);
});

test("ancien prix 299 et ancien supplément 88 absents des textes", () => {
  const all = JSON.stringify(DICTS, (_k, v) => (typeof v === "function" ? String(v("X")) : v));
  assert.ok(!/\b299\b/.test(all) && !/\b88\b/.test(all) && !/\b371\b/.test(all));
});

test("marques proposées et saisie libre", () => {
  assert.deepEqual([...BRANDS], ["SEAT", "DACIA", "BMW", "Mercedes-Benz", "Volkswagen", "Renault", "Peugeot", "Audi"]);
  assert.equal(sanitizeBrand("  Toyota <b>"), "Toyota b");
  assert.equal(sanitizeBrand("Mercedes-Benz"), "Mercedes-Benz");
  assert.ok(sanitizeBrand("x".repeat(80)).length <= 24);
  assert.ok(isBrandValid("Kia") && isBrandValid("Mercedes-Benz") && isBrandValid("تويوتا"));
  assert.ok(!isBrandValid("") && !isBrandValid("A") && !isBrandValid("12345") && !isBrandValid("Kia 12345"));
});

test("messages WhatsApp : bons choix et prix exact (FR)", () => {
  const none = buildConfigMessage("fr", { support: "none", brand: "" });
  assert.match(none, /Formule : Paire de plaques seule/);
  assert.match(none, /Paire de plaques \(avant \+ arrière\) : 283 DH/);
  assert.match(none, /Total : 283 DH/);
  assert.match(none, /Livraison gratuite\. À Casablanca : installation également gratuite, incluse dans le prix\./);
  const std = buildConfigMessage("fr", { support: "standard", brand: "" });
  assert.match(std, /Paire de supports standard \(2 supports\) : \+87 DH/);
  assert.match(std, /Total : 370 DH/);
  const cus = buildConfigMessage("fr", { support: "custom", brand: "BMW" });
  assert.match(cus, /Paire de supports personnalisés \(2 supports\) : « BMW »/);
  assert.match(cus, /à me confirmer avant fabrication/);
  assert.match(cus, /Total : 283 DH \+ paire de supports personnalisés \(tarif à confirmer\)/);
  assert.ok(!/\b(370|371|88)\b/.test(cus));
});

test("messages WhatsApp : version arabe", () => {
  const std = buildConfigMessage("ar", { support: "standard", brand: "" });
  assert.match(std, /370 درهم/);
  assert.match(std, /\+87 درهم/);
  assert.match(buildConfigMessage("ar", { support: "custom", brand: "Audi" }), /« Audi »/);
  for (const l of ["fr", "ar"] as const) assert.ok(!getDict(l).config.pendingTotal.match(/\d/));
});

test("les prix sont toujours exprimés par paire complète (FR et AR)", () => {
  for (const [lang, w] of [["fr", /paire/i], ["ar", /زوج/]] as const) {
    const t = getDict(lang);
    for (const k of ["none", "standard", "custom"] as const) {
      assert.match(t.config.options[k].name, w, `${lang} option ${k}`);
      assert.match(t.config.priceDetail[k], w, `${lang} prix ${k}`);
    }
    for (const l of [t.config.lines.plate, t.config.lines.standard, t.config.lines.custom, t.whatsapp.config.plateLabel, t.whatsapp.config.standardLabel, t.whatsapp.config.customLabel, t.offer.withSupport, t.offer.supportsNote, t.models.withSupport("X")]) assert.match(l, w, `${lang} ${l}`);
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
