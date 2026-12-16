export type RequestKind = "commande" | "devis";
export type RequestInput = {
  id: string;
  productSlug: string;
  kind: RequestKind;
  phone: string;
  email: string;
  facebook: string;
  description: string;
};
export type RequestField = "contact" | "phone" | "email" | "facebook" | "description";
export type RequestErrors = Partial<Record<RequestField, string>>;
export type ParsedRequest =
  | { ok: true; data: RequestInput }
  | { ok: false; error: string; fields?: RequestErrors };

export const emailPattern = /^[^\s@<>(),;:\\"]+@[^\s@<>(),;:\\"]+\.[^\s@<>(),;:\\"]+$/;

export function parseRequest(form: FormData): ParsedRequest {
  const names = ["id", "productSlug", "kind", "phone", "email", "facebook", "description", "website"] as const;
  const values: Record<string, string> = {};
  for (const name of names) {
    const value = form.get(name);
    if (value !== null && typeof value !== "string") return { ok: false, error: "requestForm.errors.invalid" };
    values[name] = (value ?? "").trim();
  }
  const { id, productSlug, kind, phone, facebook, description, website } = values;
  const email = values.email.toLowerCase();
  if (website || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)
    || !productSlug || productSlug.length > 200 || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(productSlug)
    || (kind !== "commande" && kind !== "devis")) {
    return { ok: false, error: "requestForm.errors.invalid" };
  }
  const fields: RequestErrors = {};
  if (!phone && !email && !facebook) fields.contact = "requestForm.contactError";
  if (phone && (!/^\+?[0-9 ()-]{7,19}$/.test(phone) || phone.replace(/\D/g, "").length < 8)) fields.phone = "requestForm.errors.phone";
  if (email && (email.length > 254 || !emailPattern.test(email))) fields.email = "requestForm.errors.email";
  if (facebook) {
    try {
      const url = new URL(facebook);
      if (facebook.length > 500 || !["http:", "https:"].includes(url.protocol)
        || url.username || url.password || !(url.hostname === "facebook.com" || url.hostname.endsWith(".facebook.com") || url.hostname === "fb.com")) {
        fields.facebook = "requestForm.errors.facebook";
      }
    } catch { fields.facebook = "requestForm.errors.facebook"; }
  }
  if (description.length > 2000 || (kind === "devis" && description.length < 10)) fields.description = "requestForm.errors.description";
  if (Object.keys(fields).length) return { ok: false, error: "requestForm.errors.invalid", fields };
  return { ok: true, data: { id, productSlug, kind, phone, email, facebook, description } };
}
