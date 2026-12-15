"use client";
import { useTranslations } from "@/i18n/provider";


import { useRef, useState, type FormEvent } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

function hasContact(form: HTMLFormElement) {
  const data = new FormData(form);
  return ["phone", "email", "facebook"].some(name => String(data.get(name) ?? "").trim().length > 0);
}

export function ProductRequest({ productName }: { productName: string }) {
  const t = useTranslations();

  const [mode, setMode] = useState<"commande" | "devis">("commande");
  const [status, setStatus] = useState("");
  const [contactError, setContactError] = useState(false);
  const phone = useRef<HTMLInputElement>(null);

  function selectMode(nextMode: "commande" | "devis") {
    setMode(nextMode);
    setStatus("");
    setContactError(false);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!hasContact(event.currentTarget)) {
      setStatus("");
      setContactError(true);
      phone.current?.focus();
      return;
    }
    setContactError(false);
    setStatus("requestForm.success");
  }

  return <div id="demande-produit" className="product-request">
    <Dialog.Root>
    <div className="product-request-actions">
      <Dialog.Trigger render={<Button className="shop-button" />} onClick={() => selectMode("commande")}>{t("common.actions.order")}</Dialog.Trigger>
      <Dialog.Trigger render={<Button variant="outline" className="product-request-quote" />} onClick={() => selectMode("devis")}>{t("common.actions.requestQuote")}</Dialog.Trigger>
    </div>
    <Dialog.Portal>
      <Dialog.Backdrop className="product-request-backdrop" />
      <Dialog.Popup className="product-request-modal" initialFocus={interaction => interaction === "touch" ? true : phone.current}>
        <div className="product-request-modal-header">
          <Dialog.Title id="product-request-title">{mode === "commande" ? t("requestForm.orderTitle") : t("requestForm.quoteTitle")}</Dialog.Title>
          <Dialog.Description>{t(productName)}</Dialog.Description>
          <Dialog.Close render={<Button variant="ghost" size="icon" />} className="product-request-close" aria-label={t("requestForm.close")}><X aria-hidden="true" /></Dialog.Close>
        </div>
    <form id="product-request-form" className="store-form product-request-form" onSubmit={submit} aria-labelledby="product-request-title">
      <p className="form-notice">{t("requestForm.notice")}</p>
      <fieldset className="product-request-contact" aria-describedby="request-contact-help" onChange={event => {
        setStatus("");
        if (event.currentTarget.form && hasContact(event.currentTarget.form)) setContactError(false);
      }}>
        <legend>{t("requestForm.contactTitle")}</legend>
        <p id="request-contact-help">{t("requestForm.contactHelp")}</p>
        <div className="store-form-field"><Label htmlFor="request-phone">{t("requestForm.phone")}</Label><Input ref={phone} id="request-phone" name="phone" type="tel" autoComplete="tel" aria-describedby={contactError ? "request-contact-help request-contact-error" : "request-contact-help"} pattern="[+0-9 \(\)\-]{8,20}" maxLength={20} placeholder="+261 …" /></div>
        <div className="store-form-field"><Label htmlFor="request-email">{t("requestForm.email")}</Label><Input id="request-email" name="email" type="email" autoComplete="email" maxLength={254} placeholder="vous@exemple.com" /></div>
        <div className="store-form-field"><Label htmlFor="request-facebook">{t("requestForm.facebook")}</Label><Input id="request-facebook" name="facebook" type="url" maxLength={500} placeholder="https://www.facebook.com/votre.profil" /></div>
        {contactError && <p id="request-contact-error" className="product-request-error" role="alert">{t("requestForm.contactError")}</p>}
      </fieldset>
      <div className="store-form-field"><Label htmlFor="request-description">{t("requestForm.description")}</Label><Textarea id="request-description" name="description" required minLength={10} maxLength={2000} rows={5} placeholder={t("requestForm.descriptionPlaceholder")} /></div>
      <Button type="submit" className="shop-button">{mode === "commande" ? t("requestForm.submitOrder") : t("requestForm.submitQuote")}</Button>
      <p role="status" className="form-status">{t(status)}</p>
    </form>
      </Dialog.Popup>
    </Dialog.Portal>
    </Dialog.Root>
  </div>;
}
