import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";
import { loadEnvConfig } from "@next/env";
import postgres from "postgres";
import { saveRequest } from "./src/features/requests/repository";
import { deliverConfirmation } from "./src/features/requests/email";

loadEnvConfig(process.cwd());
const schema = "request_check_" + randomUUID().replaceAll("-", "");
const options = { ssl: { ca: readFileSync(process.env.AIVEN_CA_CERT_PATH!), rejectUnauthorized: true }, max: 5, connect_timeout: 10 };
const admin = postgres(process.env.DATABASE_URL!, options);
const db = postgres(process.env.DATABASE_URL!, { ...options, connection: { search_path: schema } });
const input = (email = "client@example.invalid") => ({ id: randomUUID(), productSlug: "test-table", kind: "commande" as const, phone: "", email, facebook: "", description: "" });

async function main() {
  await admin`create schema ${admin(schema)}`;
  try {
    await db`create table products (id uuid primary key, slug text, name text, price integer)`;
    const migration = readFileSync("../vente_meuble_admin/drizzle/20261216101140_shocking_shriek/migration.sql", "utf8");
    for (const sql of migration.split("--> statement-breakpoint")) if (sql.trim()) await db.unsafe(sql);
    const productId = randomUUID();
    await db`insert into products values (${productId}, 'test-table', 'Test table', 150000)`;
    const first = input();
    const duplicates = await Promise.all([saveRequest(first, "fr", db), saveRequest(first, "fr", db)]);
    assert.equal(duplicates.filter(result => result.created).length, 1);
    assert.equal((await db`select * from customer_requests`).length, 1);
    await assert.rejects(saveRequest({ ...first, description: "changed" }, "fr", db));
    assert.equal((await db`select "productPrice" from customer_requests`)[0].productPrice, 150000);
    let sent = 0;
    const mailer = async () => { sent++; return true; };
    await Promise.all([deliverConfirmation(first.id, db, mailer), deliverConfirmation(first.id, db, mailer)]);
    assert.equal(sent, 1);
    assert.equal((await db`select "emailStatus" from customer_requests where id=${first.id}`)[0].emailStatus, "sent");
    await deliverConfirmation(first.id, db, mailer);
    assert.equal(sent, 1);

    const failure = input("failed@example.invalid");
    await saveRequest(failure, "mg", db);
    await deliverConfirmation(failure.id, db, async () => { throw Error("SMTP unavailable"); });
    assert.equal((await db`select "emailStatus" from customer_requests where id=${failure.id}`)[0].emailStatus, "failed");
    await db`update customer_requests set "emailAttemptedAt" = now() - interval '20 minutes' where id=${failure.id}`;
    assert.equal(await deliverConfirmation(failure.id, db, mailer), "sent");

    const noEmail = { ...input(""), phone: "+261340000000" };
    await saveRequest(noEmail, "fr", db);
    assert.equal(await deliverConfirmation(noEmail.id, db, mailer), "not_requested");
    const quote = { ...input("quote@example.invalid"), kind: "devis" as const, description: "Une table de deux metres" };
    await saveRequest(quote, "mg", db);
    for (let n = 0; n < 4; n++) await saveRequest(input(), "fr", db);
    await assert.rejects(saveRequest(input(), "fr", db), /rateLimit/);
    await assert.rejects(saveRequest({ ...input("missing@example.invalid"), productSlug: "missing" }, "fr", db), /productUnavailable/);
    await db`delete from products where id=${productId}`;
    assert.equal((await db`select "productId", "productName" from customer_requests where id=${first.id}`)[0].productId, null);
    assert.equal((await db`select "productName" from customer_requests where id=${first.id}`)[0].productName, "Test table");
    console.log("Database checks passed: persistence, concurrent retries, contact limits, email failure/retry, and product snapshots.");
  } finally {
    await db.end({ timeout: 5 });
    assert.match(schema, /^request_check_[a-f0-9]{32}$/);
    await admin`drop schema ${admin(schema)} cascade`;
    await admin.end({ timeout: 5 });
  }
}
main().catch(() => { console.error("Database verification failed"); process.exitCode = 1; });
