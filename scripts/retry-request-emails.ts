import { loadEnvConfig } from "@next/env";
import { getDb } from "../src/lib/db";
import { smtpConfig } from "../src/lib/mail";
import { deliverConfirmation } from "../src/features/requests/email";

loadEnvConfig(process.cwd());

async function main() {
  if (!smtpConfig()) throw new Error("Configurez SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD et SMTP_FROM dans .env.local.");
  const db = getDb();
  try {
    const rows = await db<{ id: string }[]>`select id from customer_requests
      where "emailStatus" in ('pending', 'failed', 'sending') and "emailAttempts" < 5
        and ("emailAttemptedAt" is null or "emailAttemptedAt" < now() - interval '15 minutes')
      order by "createdAt" limit 50`;
    const counts = { sent: 0, remaining: 0 };
    for (const row of rows) {
      if (await deliverConfirmation(row.id, db) === "sent") counts.sent++;
      else counts.remaining++;
    }
    console.log(counts);
  } finally { await db.end({ timeout: 5 }); }
}

main().catch(() => { console.error("Relance impossible : vérifiez la configuration SMTP et la base de données."); process.exitCode = 1; });
