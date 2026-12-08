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
  assert.match(none, /Formule : Plaque seule/);
  assert.match(none, /Total : 283 DH/);
  const std = buildConfigMessage("fr", { support: "standard", brand: "" });
  assert.match(std, /Support standard : \+87 DH/);
  assert.match(std, /Total : 370 DH/);
  const cus = buildConfigMessage("fr", { support: "custom", brand: "BMW" });
  assert.match(cus, /Support personnalisé : « BMW »/);
  assert.match(cus, /à me confirmer avant fabrication/);
  assert.match(cus, /Total : 283 DH \+ support personnalisé \(tarif à confirmer\)/);
  assert.ok(!/\b(370|371|88)\b/.test(cus));
});

test("messages WhatsApp : version arabe", () => {
  const std = buildConfigMessage("ar", { support: "standard", brand: "" });
  assert.match(std, /370 درهم/);
  assert.match(std, /\+87 درهم/);
  assert.match(buildConfigMessage("ar", { support: "custom", brand: "Audi" }), /« Audi »/);
  for (const l of ["fr", "ar"] as const) assert.ok(!getDict(l).config.pendingTotal.match(/\d/));
});
