import assert from "node:assert/strict";
import test from "node:test";
import { confirmationEmail } from "./email-template";
import { smtpConfig } from "../../lib/mail";

test("confirmation is localized and includes the product and reference", () => {
  for (const locale of ["fr", "mg"] as const) for (const kind of ["commande", "devis"] as const) {
    const mail = confirmationEmail({ id: "request-reference", kind, productName: "Table en bois", locale });
    assert.match(mail.text, /request-reference/);
    assert.match(mail.text, /Table en bois/);
    assert.doesNotMatch(mail.text + mail.subject, /requestEmail\./);
    assert.match(mail.text, locale === "fr" ? /responsable vous contactera/ : /Hifandray aminao/);
  }
});

test("SMTP configuration requires credentials and TLS ports", () => {
  const config = { SMTP_HOST: "smtp.example.com", SMTP_PORT: "465", SMTP_USER: "sender@example.com", SMTP_PASSWORD: "test-secret", SMTP_FROM: "sender@example.com" };
  assert.equal(smtpConfig({}), null);
  assert.equal(smtpConfig({ ...config, SMTP_PASSWORD: "" }), null);
  assert.equal(smtpConfig({ ...config, SMTP_PORT: "25" }), null);
  assert.equal(smtpConfig({ ...config, SMTP_FROM: "sender@example.com\r\nBcc:other@example.com" }), null);
  assert.equal(smtpConfig(config)?.port, 465);
  assert.equal(smtpConfig({ ...config, SMTP_PORT: "587" })?.port, 587);
});
