"use client";

import { useEffect, useRef, useState, useTransition, type FormEvent } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { CheckCircle2, X } from "lucide-react";
import { useTranslations } from "@/i18n/provider";
import { submitProductRequest, type RequestResult } from "@/features/requests/actions";
import type { RequestErrors, RequestKind } from "@/features/requests/validation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function ProductRequest({ productName, productSlug }: { productName: string; productSlug: string }) {
  const t = useTranslations();
  const [mode, setMode] = useState<RequestKind>("commande");
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState("");
  const [fields, setFields] = useState<RequestErrors>({});
  const [confirmation, setConfirmation] = useState<Extract<RequestResult, { ok: true }> | null>(null);
  const phone = useRef<HTMLInputElement>(null);
  const confirmationClose = useRef<HTMLButtonElement>(null);
  const submissionId = useRef<string | null>(null);
  const submitting = useRef(false);

  useEffect(() => { if (confirmation) confirmationClose.current?.focus(); }, [confirmation]);

  function selectMode(nextMode: RequestKind) {
    setMode(nextMode);
    setError("");
    setFields({});
    setConfirmation(null);
    submissionId.current = null;
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    if (!["phone", "email", "facebook"].some(name => String(data.get(name) ?? "").trim())) {
      setFields({ contact: "requestForm.contactError" });
      phone.current?.focus();
      return;
    }
    submissionId.current ??= crypto.randomUUID();
    data.set("id", submissionId.current);
    data.set("productSlug", productSlug);
    data.set("kind", mode);
    submitting.current = true;
    setError("");
    setFields({});
    startTransition(async () => {
      try {
        const result = await submitProductRequest(data);
        if (result.ok) setConfirmation(result);
        else {
          setError(result.error);
          setFields(result.fields ?? {});
          const first = Object.keys(result.fields ?? {})[0];
          if (first === "contact") phone.current?.focus();
          else if (first) form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
        }
      } catch { setError("requestForm.errors.network"); }
      finally { submitting.current = false; }
    });
  }

  return <div id="demande-produit" className="product-request">
    <Dialog.Root open={open} onOpenChange={(nextOpen, details) => {
      if (submitting.current) { details.cancel(); return; }
      setOpen(nextOpen);
    }}>
      <div className="product-request-actions">
        <Dialog.Trigger render={<Button className="shop-button" />} onClick={() => selectMode("commande")}>{t("common.actions.order")}</Dialog.Trigger>
        <Dialog.Trigger render={<Button variant="outline" className="product-request-quote" />} onClick={() => selectMode("devis")}>{t("common.actions.requestQuote")}</Dialog.Trigger>
      </div>
      <Dialog.Portal>
        <Dialog.Backdrop className="product-request-backdrop" />
        <Dialog.Popup className={confirmation ? "product-request-modal product-request-confirmation" : "product-request-modal"} initialFocus={interaction => interaction === "touch" ? true : phone.current}>
          {confirmation ? <>
            <CheckCircle2 size={44} aria-hidden="true" />
            <Dialog.Title>{t("requestForm.successTitle")}</Dialog.Title>
            <Dialog.Description>{t("requestForm.success")}</Dialog.Description>
            {confirmation.emailStatus === "sent" && <p className="fineprint">{t("requestForm.emailSent")}</p>}
            {!["sent", "not_requested"].includes(confirmation.emailStatus) && <p className="fineprint">{t("requestForm.emailPending")}</p>}
            <Dialog.Close render={<Button ref={confirmationClose} className="shop-button" />}>{t("requestForm.confirmClose")}</Dialog.Close>
          </> : <>
            <div className="product-request-modal-header">
              <Dialog.Title id="product-request-title">{t(mode === "commande" ? "requestForm.orderTitle" : "requestForm.quoteTitle")}</Dialog.Title>
              <Dialog.Description>{productName}</Dialog.Description>
              <Dialog.Close disabled={pending} render={<Button variant="ghost" size="icon" />} className="product-request-close" aria-label={t("requestForm.close")}><X aria-hidden="true" /></Dialog.Close>
            </div>
            <form id="product-request-form" className="store-form product-request-form" onSubmit={submit} aria-labelledby="product-request-title" aria-busy={pending}>
              <div className="product-request-honeypot" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
              <fieldset disabled={pending} className="product-request-contact" aria-describedby="request-contact-help" onChange={() => { setError(""); setFields({}); }}>
                <legend>{t("requestForm.contactTitle")}</legend>
                <p id="request-contact-help">{t("requestForm.contactHelp")}</p>
                <div className="store-form-field">
                  <Label htmlFor="request-phone">{t("requestForm.phone")}</Label>
                  <Input ref={phone} id="request-phone" name="phone" type="tel" autoComplete="tel" aria-invalid={Boolean(fields.phone || fields.contact)} aria-describedby={fields.phone ? "request-phone-error" : "request-contact-help"} pattern="[+0-9 \(\)\-]{8,20}" maxLength={20} placeholder="+261 …" />
                  {fields.phone && <p id="request-phone-error" className="product-request-error">{t(fields.phone)}</p>}
                </div>
                <div className="store-form-field">
                  <Label htmlFor="request-email">{t("requestForm.email")}</Label>
                  <Input id="request-email" name="email" type="email" autoComplete="email" maxLength={254} placeholder="vous@exemple.com" aria-invalid={Boolean(fields.email)} aria-describedby={fields.email ? "request-email-error" : undefined} />
                  {fields.email && <p id="request-email-error" className="product-request-error">{t(fields.email)}</p>}
                </div>
                <div className="store-form-field">
                  <Label htmlFor="request-facebook">{t("requestForm.facebook")}</Label>
                  <Input id="request-facebook" name="facebook" type="url" maxLength={500} placeholder="https://www.facebook.com/votre.profil" aria-invalid={Boolean(fields.facebook)} aria-describedby={fields.facebook ? "request-facebook-error" : undefined} />
                  {fields.facebook && <p id="request-facebook-error" className="product-request-error">{t(fields.facebook)}</p>}
                </div>
                {fields.contact && <p className="product-request-error" role="alert">{t(fields.contact)}</p>}
              </fieldset>
              <div className="store-form-field">
                <Label htmlFor="request-description">{t(mode === "devis" ? "requestForm.description" : "requestForm.descriptionOptional")}</Label>
                <Textarea id="request-description" name="description" disabled={pending} required={mode === "devis"} minLength={mode === "devis" ? 10 : undefined} maxLength={2000} rows={5} placeholder={t("requestForm.descriptionPlaceholder")} aria-invalid={Boolean(fields.description)} aria-describedby={fields.description ? "request-description-error" : undefined} />
                {fields.description && <p id="request-description-error" className="product-request-error">{t(fields.description)}</p>}
              </div>
              <Button type="submit" disabled={pending} className="shop-button">{t(pending ? "requestForm.sending" : mode === "commande" ? "requestForm.submitOrder" : "requestForm.submitQuote")}</Button>
              {error && <p role="alert" className="product-request-error">{t(error)}</p>}
            </form>
          </>}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  </div>;
}
