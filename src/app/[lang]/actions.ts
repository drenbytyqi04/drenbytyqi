"use server";

import { getDictionary, hasLocale } from "@/dictionaries";

export type ContactState = { status: "idle" | "success" | "error"; message: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const lang = String(formData.get("lang") ?? "");
  const t = getDictionary(hasLocale(lang) ? lang : "sq").contact;

  // Honeypot: real visitors never fill this hidden field.
  if (formData.get("company")) return { status: "success", message: t.success };

  const name = String(formData.get("name") ?? "").trim().slice(0, 100);
  const email = String(formData.get("email") ?? "").trim().slice(0, 200);
  const message = String(formData.get("message") ?? "").trim().slice(0, 5000);

  if (!EMAIL_RE.test(email) || message.length < 10) {
    return { status: "error", message: t.invalid };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    console.warn("Contact form: RESEND_API_KEY or CONTACT_TO_EMAIL is not set.");
    return { status: "error", message: t.notConfigured };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL ?? "Dren.dev <onboarding@resend.dev>",
        to: [to],
        reply_to: email,
        subject: `Mesazh i ri nga ${name || email}`,
        text: `Emri: ${name || "-"}\nEmail: ${email}\nGjuha: ${lang}\n\n${message}`,
      }),
    });
    if (!res.ok) {
      console.error("Resend error", res.status, await res.text());
      return { status: "error", message: t.error };
    }
    return { status: "success", message: t.success };
  } catch (err) {
    console.error("Contact form failed", err);
    return { status: "error", message: t.error };
  }
}
