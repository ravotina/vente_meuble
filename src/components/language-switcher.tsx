"use client";

import { useFormStatus } from "react-dom";
import { changeLocale } from "@/i18n/actions";
import { useLocale } from "@/i18n/provider";

function LanguageOptions() {
  const { locale, t } = useLocale();
  const { pending } = useFormStatus();
  return <div role="group" aria-label={t("navigation.language")} aria-busy={pending}>
    {(["fr", "mg"] as const).map(value => <button key={value} type="submit" name="locale" value={value} lang={value} aria-label={value === "fr" ? "Français" : "Malagasy"} aria-pressed={locale === value} disabled={pending}>
      {value.toUpperCase()}
    </button>)}
  </div>;
}

export function LanguageSwitcher() {
  return <form action={changeLocale} className="language-switcher"><LanguageOptions /></form>;
}
