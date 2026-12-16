import "server-only";
import { getDb } from "../../lib/db";
import { sendConfirmation, smtpConfig } from "../../lib/mail";
import type { Locale } from "../../i18n/shared";
import { confirmationEmail } from "./email-template";
import type { RequestKind } from "./validation";

export type EmailStatus = "not_requested" | "pending" | "sending" | "sent" | "failed";
type EmailRequest = { id: string; email: string; kind: RequestKind; productName: string; locale: Locale };

export async function deliverConfirmation(id: string, db = getDb(), send = sendConfirmation): Promise<EmailStatus> {
  const [current] = await db<{ emailStatus: EmailStatus }[]>`select "emailStatus" from customer_requests where id = ${id}`;
  if (!current) throw new Error("request_not_found");
  if (current.emailStatus === "not_requested" || current.emailStatus === "sent") return current.emailStatus;
  if (send === sendConfirmation && !smtpConfig()) return "pending";

  // A claim prevents concurrent form retries and the retry script from sending twice.
  const [request] = await db<EmailRequest[]>`update customer_requests
    set "emailStatus" = 'sending', "emailAttempts" = "emailAttempts" + 1, "emailAttemptedAt" = now()
    where id = ${id} and email is not null and "emailAttempts" < 5
      and (("emailStatus" in ('pending', 'failed') and ("emailAttemptedAt" is null or "emailAttemptedAt" < now() - interval '5 minutes'))
        or ("emailStatus" = 'sending' and "emailAttemptedAt" < now() - interval '15 minutes'))
    returning id, email, kind, "productName", locale`;
  if (!request) return current.emailStatus;
  let sent = false;
  try { sent = await send({ to: request.email, id: request.id, ...confirmationEmail(request) }); }
  catch { /* The saved request remains available to the admin; never log contact data. */ }
  await db`update customer_requests set "emailStatus" = ${sent ? "sent" : "failed"},
    "emailSentAt" = ${sent ? new Date() : null} where id = ${id}`;
  return sent ? "sent" : "failed";
}
