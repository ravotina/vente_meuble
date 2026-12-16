"use server";

import { getLocale } from "../../i18n/server";
import { parseRequest, type RequestErrors } from "./validation";
import { RequestSaveError, saveRequest } from "./repository";
import { deliverConfirmation, type EmailStatus } from "./email";

export type RequestResult =
  | { ok: true; id: string; emailStatus: EmailStatus }
  | { ok: false; error: string; fields?: RequestErrors };

// This is intentionally a public submission endpoint; reading and managing requests requires admin authentication.
export async function submitProductRequest(form: FormData): Promise<RequestResult> {
  const parsed = parseRequest(form);
  if (!parsed.ok) return parsed;
  try {
    const saved = await saveRequest(parsed.data, await getLocale());
    let emailStatus: EmailStatus = parsed.data.email ? "pending" : "not_requested";
    try { emailStatus = await deliverConfirmation(saved.id); }
    catch { console.error("request_confirmation_pending"); }
    return { ok: true, id: saved.id, emailStatus };
  } catch (error) {
    if (error instanceof RequestSaveError) return { ok: false, error: error.key };
    console.error("request_save_failed");
    return { ok: false, error: "requestForm.errors.save" };
  }
}
