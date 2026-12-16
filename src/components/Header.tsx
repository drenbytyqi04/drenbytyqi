"use client";

import Link from "next/link";
import { useState } from "react";
import type { Dictionary, Locale } from "@/dictionaries";
import { site } from "@/lib/site";

export function Header({ lang, t }: { lang: Locale; t: Dictionary["nav"] }) {
  const [open, setOpen] = useState(false);
  const other: Locale = lang === "sq" ? "en" : "sq";
  const close = () => setOpen(false);

  return (
    <header className="hdr">
      <div className="wrap">
        <a className="logo" href="#top">
          {"{/}"} {site.brand}
        </a>
        <button
          className="mb"
          aria-label={t.menu}
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
        <nav id="nav" className={`nav${open ? " open" : ""}`} onClick={close}>
          <a href="#work">{t.work}</a>
          <a href="#services">{t.services}</a>
          <a href="#about">{t.about}</a>
          <a href="#contact">{t.contact}</a>
          <Link className="lang" href={`/${other}`} hrefLang={other} lang={other}>
            {t.switchTo}
          </Link>
        </nav>
      </div>
    </header>
  );
}
