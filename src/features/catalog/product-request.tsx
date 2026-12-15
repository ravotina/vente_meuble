"use client";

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
    setStatus("Formulaire vérifié. Cette démonstration n’envoie ni n’enregistre votre demande.");
  }

  return <div id="demande-produit" className="product-request">
    <Dialog.Root>
    <div className="product-request-actions">
      <Dialog.Trigger render={<Button className="shop-button" />} onClick={() => selectMode("commande")}>Commander</Dialog.Trigger>
      <Dialog.Trigger render={<Button variant="outline" className="product-request-quote" />} onClick={() => selectMode("devis")}>Demander un devis</Dialog.Trigger>
    </div>
    <Dialog.Portal>
      <Dialog.Backdrop className="product-request-backdrop" />
      <Dialog.Popup className="product-request-modal" initialFocus={interaction => interaction === "touch" ? true : phone.current}>
        <div className="product-request-modal-header">
          <Dialog.Title id="product-request-title">{mode === "commande" ? "Votre demande de commande" : "Votre demande de devis"}</Dialog.Title>
          <Dialog.Description>{productName}</Dialog.Description>
          <Dialog.Close render={<Button variant="ghost" size="icon" />} className="product-request-close" aria-label="Fermer le formulaire"><X aria-hidden="true" /></Dialog.Close>
        </div>
    <form id="product-request-form" className="store-form product-request-form" onSubmit={submit} aria-labelledby="product-request-title">
      <p className="form-notice">Formulaire de démonstration : l’envoi sera activé ultérieurement.</p>
      <fieldset className="product-request-contact" aria-describedby="request-contact-help" onChange={event => {
        setStatus("");
        if (event.currentTarget.form && hasContact(event.currentTarget.form)) setContactError(false);
      }}>
        <legend>Vos coordonnées</legend>
        <p id="request-contact-help">Renseignez au moins un moyen de contact : téléphone, email ou lien Facebook.</p>
        <div className="store-form-field"><Label htmlFor="request-phone">Numéro de téléphone</Label><Input ref={phone} id="request-phone" name="phone" type="tel" autoComplete="tel" aria-describedby={contactError ? "request-contact-help request-contact-error" : "request-contact-help"} pattern="[+0-9 \(\)\-]{8,20}" maxLength={20} placeholder="+261 …" /></div>
        <div className="store-form-field"><Label htmlFor="request-email">Email</Label><Input id="request-email" name="email" type="email" autoComplete="email" maxLength={254} placeholder="vous@exemple.com" /></div>
        <div className="store-form-field"><Label htmlFor="request-facebook">Lien Facebook</Label><Input id="request-facebook" name="facebook" type="url" maxLength={500} placeholder="https://www.facebook.com/votre.profil" /></div>
        {contactError && <p id="request-contact-error" className="product-request-error" role="alert">Ajoutez un numéro de téléphone, un email ou un lien Facebook pour continuer.</p>}
      </fieldset>
      <div className="store-form-field"><Label htmlFor="request-description">Description *</Label><Textarea id="request-description" name="description" required minLength={10} maxLength={2000} rows={5} placeholder="Précisez les dimensions, la quantité, les finitions et le lieu de livraison souhaités…" /></div>
      <Button type="submit" className="shop-button">{mode === "commande" ? "Tester la demande de commande" : "Tester la demande de devis"}</Button>
      <p role="status" className="form-status">{status}</p>
    </form>
      </Dialog.Popup>
    </Dialog.Portal>
    </Dialog.Root>
  </div>;
}
