import Image from "next/image";
import { notFound } from "next/navigation";
import { ContactForm } from "@/components/ContactForm";
import { Effects } from "@/components/Effects";
import { Header } from "@/components/Header";
import { ProjectRow } from "@/components/ProjectRow";
import { getDictionary, hasLocale } from "@/dictionaries";
import { projects, site } from "@/lib/site";
import portrait from "../../../public/dren.jpg";

async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const socials = site.socials.filter((s) => s.href);
  const year = await currentYear();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: "Web Developer",
    url: `${site.url}/${lang}`,
    address: { "@type": "PostalAddress", addressLocality: "Prishtina", addressCountry: "XK" },
    sameAs: socials.map((s) => s.href),
  };

  return (
    <>
      <a className="skip" href="#main">
        {lang === "sq" ? "Kalo te përmbajtja" : "Skip to content"}
      </a>
      <Header lang={lang} t={t.nav} />

      <main id="main">
        <section className="hero" id="top">
          <div className="glow" />
          <div className="wrap" style={{ position: "relative" }}>
            <h1>
              <span className="ang" aria-hidden="true">&lt;</span>
              <span className="sl" aria-hidden="true" />
              {t.hero.title}
              <span className="ang" aria-hidden="true">&gt;</span>
            </h1>
            <p className="tl">{`//${t.hero.tagline}//`}</p>
            <div className="mac" aria-hidden="true">
              <div className="sc">
                <div className="ed">
                  <div>
                    <em>&lt;!DOCTYPE</em> html&gt;{"\n"}&lt;<b>html</b> lang=<u>&quot;{lang}&quot;</u>&gt;{"\n"} &lt;<b>head</b>&gt;{"\n"}  &lt;
                    <b>title</b>&gt;{site.brand}&lt;/<b>title</b>&gt;{"\n"} &lt;/<b>head</b>&gt;{"\n"} &lt;<b>body</b>&gt;{"\n"}  &lt;<b>h1</b>&gt;
                    {t.hero.screen}&lt;/<b>h1</b>&gt;{"\n"} &lt;/<b>body</b>&gt;{"\n"}&lt;/<b>html</b>&gt;
                  </div>
                  <aside>
                    .hero {"{"}
                    {"\n"} color: <u>#fff</u>;{"\n"} font: <u>500</u>;{"\n"}
                    {"}"}
                    {"\n\n"}.mac {"{"}
                    {"\n"} glow: <u>on</u>;{"\n"}
                    {"}"}
                  </aside>
                </div>
                <div className="hi">{t.hero.screen}</div>
              </div>
              <div className="st" />
              <div className="ft" />
            </div>
          </div>
        </section>

        <section className="intro">
          <div className="wrap">
            <h2 className="rv">{t.intro.title}</h2>
            <div className="cw rv">
              <div className="dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
              {"//"}
              <p>{t.intro.body}</p>
              {"//"}
            </div>
          </div>
        </section>

        <section className="work" id="work">
          <div className="wrap">
            <div className="wh rv">
              <h2>{t.work.title}</h2>
              <p>{t.work.subtitle}</p>
            </div>
            {projects.map((p) => (
              <ProjectRow key={p.slug} project={p} t={t.work} />
            ))}
          </div>
        </section>

        <section className="svc" id="services">
          <div className="wrap">
            <h2 className="rv">{t.services.title}</h2>
            <div className="cards">
              {t.services.items.map((s, i) => (
                <div key={s.title} className={`sv rv${i === 0 ? " w" : ""}`}>
                  <div className="dots" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="ab" id="about">
          <div className="mq" aria-hidden="true">
            <div>
              {t.about.marquee} · {t.about.marquee} ·
            </div>
            <div>
              {t.about.marquee} · {t.about.marquee} ·
            </div>
          </div>
          <div className="wrap">
            <div className="pic rv">
              <Image src={portrait} alt={t.about.photoAlt} fill sizes="(max-width: 800px) 90vw, 520px" placeholder="blur" />
            </div>
            <div className="rv">
              <h3>{t.about.heading}</h3>
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
              <div className="help">
                <h4>{t.about.helpTitle}</h4>
                <ol>
                  {t.about.help.map((h, i) => (
                    <li key={h.title} className="hl">
                      <span>0{i + 1}.</span>
                      <b>{h.title}</b>
                      <em>{h.detail}</em>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section className="ct" id="contact">
          <div className="wrap">
            <h2 className="rv">
              <span className="ang" aria-hidden="true">&lt;</span>
              <span className="sl" aria-hidden="true" />
              {t.contact.title}
              <span className="ang" aria-hidden="true">&gt;</span>
            </h2>
            <p className="tl">{t.contact.tagline}</p>
            <ContactForm lang={lang} t={t.contact} />
            {site.email && (
              <p className="direct">
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </p>
            )}
          </div>
        </section>
      </main>

      <footer className="ftr">
        <div className="wrap">
          <div>
            <nav className="fg" aria-label="Footer">
              <a href="#top">{site.brand}</a>
              <a href="#work">{t.nav.work}</a>
              <a href="#services">{t.nav.services}</a>
              <a href="#about">{t.nav.about}</a>
              <a href="#contact">{t.nav.contact}</a>
            </nav>
            <p className="cr">
              {t.footer.made} <b>{site.name}</b>
              <br />
              {site.location} · © {year}
            </p>
          </div>
          {socials.length > 0 && (
            <div className="so">
              {socials.map((s) => (
                <a key={s.label} href={s.href} aria-label={s.label} target="_blank" rel="noopener noreferrer">
                  {s.short}
                </a>
              ))}
            </div>
          )}
        </div>
      </footer>

      <Effects />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
