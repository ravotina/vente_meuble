import "server-only";
import nodemailer from "nodemailer";
import { emailPattern } from "../features/requests/validation";

export function smtpConfig(env: NodeJS.ProcessEnv = process.env) {
  const host = env.SMTP_HOST?.trim();
  const user = env.SMTP_USER?.trim();
  const pass = env.SMTP_PASSWORD;
  const from = env.SMTP_FROM?.trim();
  const port = Number(env.SMTP_PORT || 465);
  if (!host || !user || !pass || !from || !emailPattern.test(from) || ![465, 587].includes(port)) return null;
  return { host, port, user, pass, from };
}

export async function sendConfirmation(message: { to: string; subject: string; text: string; id: string }): Promise<boolean> {
  const config = smtpConfig();
  if (!config) return false;
  const transport = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.port === 465,
    requireTLS: config.port === 587,
    auth: { user: config.user, pass: config.pass },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
    dnsTimeout: 10_000,
    disableFileAccess: true,
    disableUrlAccess: true,
  });
  try {
    const result = await transport.sendMail({
      from: { name: "Maison", address: config.from },
      to: { address: message.to, name: "" },
      subject: message.subject,
      text: message.text,
      messageId: `<request-${message.id}@${config.from.split("@")[1]}>`,
    });
    return result.accepted.length > 0;
  } finally { transport.close(); }
}
