"use server";

import { cookies } from "next/headers";
import { localeCookie } from "./shared";

export async function changeLocale(data: FormData) {
  const locale = data.get("locale");
  if (locale !== "fr" && locale !== "mg") return;
  (await cookies()).set(localeCookie, locale, {
    maxAge: 60 * 60 * 24 * 365,
    path: "/",
    sameSite: "lax",
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
  });
}
