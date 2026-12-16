import "server-only";
import { createHash } from "node:crypto";
import { getDb } from "../../lib/db";
import type { Locale } from "../../i18n/shared";
import type { RequestInput } from "./validation";

export class RequestSaveError extends Error {
  constructor(public readonly key: string) { super(key); }
}

export async function saveRequest(input: RequestInput, locale: Locale, db = getDb()) {
  const hash = (value: string) => createHash("sha256").update(value).digest("hex");
  const { id, ...payload } = input;
  const payloadHash = hash(JSON.stringify(payload));
  const contactHash = hash(input.email || input.phone.replace(/\D/g, "") || input.facebook);

  return db.begin(async tx => {
    // Serialize retries of the same submission, including requests from different server instances.
    await tx`select pg_advisory_xact_lock(hashtextextended(${id}, 0))`;
    const [existing] = await tx<{ id: string; payloadHash: string }[]>`
      select id, "payloadHash" from customer_requests where id = ${id}`;
    if (existing) {
      if (existing.payloadHash !== payloadHash) throw new RequestSaveError("requestForm.errors.changed");
      return { id: existing.id, created: false };
    }
    const [product] = await tx<{ id: string; name: string; slug: string; price: number }[]>`
      select id, name, slug, price from products where slug = ${input.productSlug} limit 1`;
    if (!product) throw new RequestSaveError("requestForm.errors.productUnavailable");

    await tx`select pg_advisory_xact_lock(hashtextextended(${contactHash}, 1))`;
    const [recent] = await tx<{ count: number }[]>`
      select count(*)::int as count from customer_requests
      where "contactHash" = ${contactHash} and "createdAt" > now() - interval '1 hour'`;
    if (recent.count >= 5) throw new RequestSaveError("requestForm.errors.rateLimit");

    await tx`insert into customer_requests
      (id, kind, "productId", "productSlug", "productName", "productPrice", phone, email, facebook,
       description, locale, "payloadHash", "contactHash", "emailStatus")
      values (${id}, ${input.kind}, ${product.id}, ${product.slug}, ${product.name}, ${product.price},
        ${input.phone || null}, ${input.email || null}, ${input.facebook || null}, ${input.description},
        ${locale}, ${payloadHash}, ${contactHash}, ${input.email ? "pending" : "not_requested"})`;
    return { id, created: true };
  });
}
