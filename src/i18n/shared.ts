export type Locale = "fr" | "mg";
export type Messages = { [key: string]: string | Messages };
export const localeCookie = "maison-locale";

export function createTranslator(messages: Messages) {
  return (key: string, values: Record<string, string | number> = {}) => {
    let entry: string | Messages | undefined = messages;
    for (const segment of key.split(".")) {
      if (!entry || typeof entry === "string" || !Object.hasOwn(entry, segment)) {
        entry = undefined;
        break;
      }
      entry = entry[segment];
    }
    const message = typeof entry === "string" ? entry : key;
    return message.replace(/\{(\w+)\}/g, (placeholder, name: string) => String(values[name] ?? placeholder));
  };
}
