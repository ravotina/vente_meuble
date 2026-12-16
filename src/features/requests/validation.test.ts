import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import test from "node:test";
import { parseRequest } from "./validation";

function form(values: Record<string, string> = {}) {
  const data = new FormData();
  for (const [key, value] of Object.entries({ id: randomUUID(), productSlug: "table-test", kind: "commande", ...values })) data.set(key, value);
  return data;
}

test("an order accepts one contact and no description", () => {
  for (const contact of [{ phone: "+261340000000" }, { email: "client@example.com" }, { facebook: "https://www.facebook.com/client" }]) {
    assert.equal(parseRequest(form(contact)).ok, true);
  }
});

test("a quote requires a meaningful description on the server", () => {
  assert.equal(parseRequest(form({ kind: "devis", email: "client@example.com", description: "          " })).ok, false);
  assert.equal(parseRequest(form({ kind: "devis", email: "client@example.com", description: "Une table de deux metres" })).ok, true);
});

test("missing, malformed, or oversized contacts are rejected", () => {
  for (const values of [{}, { email: "not-an-email" }, { phone: "abcdefgh" }, { email: "a".repeat(255) + "@example.com" },
    { facebook: "javascript:alert(1)" }, { facebook: "https://facebook.com.evil.example/client" }, { facebook: "https://user:pass@facebook.com/client" }]) {
    assert.equal(parseRequest(form(values)).ok, false);
  }
});

test("normalizes contacts and accepts short optional order notes", () => {
  const result = parseRequest(form({ email: " Client@Example.COM ", description: " Merci " }));
  assert.equal(result.ok, true);
  if (result.ok) { assert.equal(result.data.email, "client@example.com"); assert.equal(result.data.description, "Merci"); }
});

test("rejects injected recipient headers, uploads, honeypot and forged request types", () => {
  for (const values of [{ email: "client@example.com\r\nBcc:else@example.com" }, { website: "spam", email: "client@example.com" },
    { kind: "paid", phone: "+261340000000" }, { id: "invalid", phone: "+261340000000" }, { description: "x".repeat(2001), phone: "+261340000000" }]) {
    assert.equal(parseRequest(form(values)).ok, false);
  }
  const upload = form({ phone: "+261340000000" });
  upload.set("email", new Blob(["not a contact"]), "upload.txt");
  assert.equal(parseRequest(upload).ok, false);
});
