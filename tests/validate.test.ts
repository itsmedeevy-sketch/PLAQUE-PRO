import { test } from "node:test";
import assert from "node:assert/strict";
import { validateQuote, looksSensitive, type QuoteInput } from "../lib/validate.ts";

const ok: QuoteInput = {
  kind: "devis", company: "Garage Atlas", contactName: "Sara", companyType: "Garage",
  phone: "+212 6 00 00 00 00", email: "a@b.ma", city: "Rabat", vehicles: "10", message: "Besoin de 10 jeux.", consent: true,
};

test("demande valide", () => assert.deepEqual(validateQuote(ok), {}));
test("refuse une CIN", () => assert.ok(validateQuote({ ...ok, message: "ma CIN AB123456" }).message));
test("refuse une immatriculation", () => assert.ok(looksSensitive("12345 | A | 6")));
test("refuse sans consentement", () => assert.ok(validateQuote({ ...ok, consent: false }).consent));
test("téléphone invalide", () => assert.ok(validateQuote({ ...ok, phone: "abc" }).phone));
test("message normal accepté", () => assert.equal(looksSensitive("Nous avons 12 véhicules à Casablanca"), false));
