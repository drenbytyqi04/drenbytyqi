"use client";

import { useActionState } from "react";
import { sendContact, type ContactState } from "@/app/[lang]/actions";
import type { Dictionary, Locale } from "@/dictionaries";
import { site } from "@/lib/site";

const initial: ContactState = { status: "idle", message: "" };

export function ContactForm({ lang, t }: { lang: Locale; t: Dictionary["contact"] }) {
  const [state, action, pending] = useActionState(sendContact, initial);

  if (state.status === "success") {
    return (
      <div className="cf" role="status">
        <p className="msg ok">{state.message}</p>
      </div>
    );
  }

  return (
    <form className="cf rv" action={action}>
      <input type="hidden" name="lang" value={lang} />
      <div className="hp" aria-hidden="true">
        <label>
          Company <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <input name="name" placeholder={t.name} aria-label={t.name} autoComplete="name" maxLength={100} />
      <input
        name="email"
        type="email"
        required
        placeholder={t.email}
        aria-label={t.email}
        autoComplete="email"
        maxLength={200}
      />
      <textarea name="message" rows={4} required minLength={10} placeholder={t.message} aria-label={t.message} maxLength={5000} />
      <button className="pill" type="submit" disabled={pending}>
        {pending ? t.sending : t.send}
      </button>
      {state.status === "error" && (
        <p className="msg err" role="alert">
          {state.message}
          {site.email && (
            <>
              {" "}
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </>
          )}
        </p>
      )}
    </form>
  );
}
