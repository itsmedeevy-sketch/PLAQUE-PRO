import { test } from "node:test";
import assert from "node:assert/strict";
import { metaCalls } from "../lib/analytics.ts";
import { refFromSearch, sanitizeRef, withRef } from "../lib/attribution.ts";

const names = (e: Parameters<typeof metaCalls>[0], p = {}) => metaCalls(e, p).map((c) => c.name);

test("un clic WhatsApp est un Lead, jamais un Purchase", () => {
  for (const e of ["whatsapp_click", "cta_click", "view_content", "model_select", "quote_success", "quote_submit", "faq_open"] as const) {
    assert.ok(!names(e, { value: 370, currency: "MAD" }).includes("Purchase"), e);
  }
  assert.deepEqual(names("whatsapp_click", { cta: "x" }), ["Lead", "WhatsAppClick"]);
});

test("ViewContent et Lead portent l'offre, la valeur et la devise (MAD)", () => {
  const vc = metaCalls("view_content", { offer: "custom", value: 405, currency: "MAD" })[0];
  assert.equal(vc.name, "ViewContent");
  assert.deepEqual(vc.params, { content_name: "custom", value: 405, currency: "MAD" });
  const lead = metaCalls("whatsapp_click", { cta: "config_order_support", offer: "support", value: 370, currency: "MAD" })[0];
  assert.deepEqual(lead.params, { content_name: "support", value: 370, currency: "MAD" });
});

test("aucune donnée personnelle ni texte saisi dans les paramètres Meta", () => {
  const all = JSON.stringify(metaCalls("whatsapp_click", { cta: "c", offer: "custom", value: 405, currency: "MAD", text: "Karim", phone: "0600" }));
  assert.ok(!/Karim|0600|text|phone/.test(all));
});

test("Lead sans valeur : pas de value/currency inventés", () => {
  assert.deepEqual(metaCalls("whatsapp_click", { cta: "hero_primary" })[0].params, {});
});

test("source du trafic : UTM nettoyés, ajoutés une seule fois au message WhatsApp", () => {
  assert.equal(refFromSearch("?utm_source=Instagram&utm_medium=bio"), "instagram-bio");
  assert.equal(refFromSearch("?utm_source=<script>&x=1"), "script");
  assert.equal(refFromSearch("?foo=bar"), "");
  assert.equal(sanitizeRef("IG Reel #3!"), "igreel3");
  const href = "https://wa.me/212600989109?text=" + encodeURIComponent("Bonjour");
  const out = withRef(href, "instagram-bio", "Réf");
  assert.equal(decodeURIComponent(out.split("text=")[1]), "Bonjour\n\nRéf : instagram-bio");
  assert.equal(withRef(out, "instagram-bio", "Réf"), out);
  assert.equal(withRef(href, "", "Réf"), href);
  assert.equal(withRef("https://example.com/?text=a", "x", "Réf"), "https://example.com/?text=a");
  assert.ok(out.startsWith("https://wa.me/212600989109?"));
});
