"use client";
import { useTranslations } from "@/i18n/provider";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
export function ContactForm({ productName }: { productName?: string }) {
  const t = useTranslations();

  const [message,setMessage]=useState("");
  function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();setMessage("contactForm.success");}
  return <form id="demande-devis" className="store-form" onSubmit={submit}><div className="form-notice">{t("contactForm.notice")}</div><div className="store-form-field"><Label htmlFor="contact-name">{t("contactForm.name")}</Label><Input id="contact-name" required name="name" autoComplete="off" maxLength={100} placeholder={t("contactForm.name")}/></div><div className="store-form-field"><Label htmlFor="contact-phone">{t("contactForm.phone")}</Label><Input id="contact-phone" required name="phone" type="tel" pattern="[+0-9 ()-]{8,20}" autoComplete="off" placeholder="+261 …"/></div><div className="store-form-field"><Label htmlFor="contact-subject">{t("contactForm.project")}</Label><Select name="subject" defaultValue={productName ? "contactForm.subjects.quote" : "contactForm.subjects.furniture"}><SelectTrigger id="contact-subject" className="store-form-select"><SelectValue>{(value: string | null) => value ? t(value) : null}</SelectValue></SelectTrigger><SelectContent className="store-select-content"><SelectItem value="contactForm.subjects.quote">{t("contactForm.subjects.quote")}</SelectItem><SelectItem value="contactForm.subjects.furniture">{t("contactForm.subjects.furniture")}</SelectItem><SelectItem value="contactForm.subjects.custom">{t("contactForm.subjects.custom")}</SelectItem><SelectItem value="contactForm.subjects.delivery">{t("contactForm.subjects.delivery")}</SelectItem><SelectItem value="contactForm.subjects.other">{t("contactForm.subjects.other")}</SelectItem></SelectContent></Select></div><div className="store-form-field"><Label htmlFor="contact-message">{t("contactForm.message")}</Label><Textarea defaultValue={productName ? t("contactForm.quoteTemplate", { name: t(productName) }) : ""} id="contact-message" required name="message" minLength={10} maxLength={2000} placeholder={t("contactForm.messagePlaceholder")}/></div><Button className="shop-button" type="submit">{t("contactForm.submit")}</Button><p role="status" className="form-status">{t(message)}</p></form>;
}
