import { cookies } from "next/headers";
import fr from "../../message/fr.json";
import mg from "../../message/mg.json";
import { createTranslator, localeCookie, type Locale } from "./shared";

export async function getLocale(): Promise<Locale> {
  return (await cookies()).get(localeCookie)?.value === "mg" ? "mg" : "fr";
}

export function getMessages(locale: Locale) {
  return locale === "mg" ? mg : fr;
}

export async function getTranslations() {
  return createTranslator(getMessages(await getLocale()));
}
