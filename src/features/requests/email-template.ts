import fr from "../../../message/fr.json";
import mg from "../../../message/mg.json";
import { createTranslator, type Locale } from "../../i18n/shared";
import type { RequestKind } from "./validation";

export function confirmationEmail(request: { id: string; kind: RequestKind; productName: string; locale: Locale }) {
  const t = createTranslator(request.locale === "mg" ? mg : fr);
  return {
    subject: t(request.kind === "commande" ? "requestEmail.orderSubject" : "requestEmail.quoteSubject"),
    // Plain text deliberately excludes the customer's free text and contact details.
    text: [t("requestEmail.greeting"), "", t(request.kind === "commande" ? "requestEmail.orderReceived" : "requestEmail.quoteReceived", { product: request.productName }),
      t("requestEmail.reference", { reference: request.id }), "", t("requestEmail.followUp"), "", t("requestEmail.signature")].join("\n"),
  };
}
