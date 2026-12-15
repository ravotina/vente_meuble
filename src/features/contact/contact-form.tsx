"use client";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
export function ContactForm({ productName }: { productName?: string }) {
  const [message,setMessage]=useState("");
  function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();setMessage("Formulaire vérifié. Ceci est une démonstration : votre message n’a pas été envoyé ni enregistré.");}
  return <form id="demande-devis" className="store-form" onSubmit={submit}><div className="form-notice">Formulaire de démonstration — utilisez des informations fictives. L’envoi sera activé ultérieurement.</div><div className="store-form-field"><Label htmlFor="contact-name">Votre nom</Label><Input id="contact-name" required name="name" autoComplete="off" maxLength={100} placeholder="Votre nom"/></div><div className="store-form-field"><Label htmlFor="contact-phone">Votre téléphone</Label><Input id="contact-phone" required name="phone" type="tel" pattern="[+0-9 ()-]{8,20}" autoComplete="off" placeholder="+261 …"/></div><div className="store-form-field"><Label htmlFor="contact-subject">Votre projet</Label><Select name="subject" defaultValue={productName ? "Demande de devis" : "Une question sur un meuble"}><SelectTrigger id="contact-subject" className="store-form-select"><SelectValue/></SelectTrigger><SelectContent className="store-select-content"><SelectItem value="Demande de devis">Demande de devis</SelectItem><SelectItem value="Une question sur un meuble">Une question sur un meuble</SelectItem><SelectItem value="Un projet de fabrication">Un projet de fabrication</SelectItem><SelectItem value="Livraison et montage">Livraison et montage</SelectItem><SelectItem value="Autre demande">Autre demande</SelectItem></SelectContent></Select></div><div className="store-form-field"><Label htmlFor="contact-message">Votre message</Label><Textarea defaultValue={productName ? `Bonjour, je souhaite obtenir un devis pour le meuble « ${productName} ».
Dimensions souhaitées :
Quantité :
Lieu de livraison :` : ""} id="contact-message" required name="message" minLength={10} maxLength={2000} placeholder="Parlez-nous de votre projet…"/></div><Button className="shop-button" type="submit">Tester le formulaire</Button><p role="status" className="form-status">{message}</p></form>;
}
