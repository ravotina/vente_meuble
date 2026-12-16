import "server-only";
import { readFileSync } from "node:fs";
import postgres from "postgres";

let client: ReturnType<typeof postgres> | undefined;
export function getDb() {
  if (!client) {
    const url = process.env.DATABASE_URL;
    const ca = process.env.AIVEN_CA_CERT_PATH;
    if (!url || !ca) throw new Error("Configurez DATABASE_URL et AIVEN_CA_CERT_PATH dans .env.local.");
    client = postgres(url, { max: 5, connect_timeout: 10, idle_timeout: 20,
      ssl: { ca: readFileSync(ca), rejectUnauthorized: true } });
  }
  return client;
}
