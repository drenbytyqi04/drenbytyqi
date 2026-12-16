# Dren.dev — Portfolio

Portofoli personal i Dren Bytyqit, ndërtuar me **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS 4**.

## Çfarë ka

- Dy gjuhë: shqip (`/sq`, default) dhe anglisht (`/en`). `/` ridrejton sipas gjuhës së shfletuesit (`src/proxy.ts`).
- Formular kontakti real me Server Action, validim dhe mbrojtje nga spam-i (honeypot). Dërgon email përmes [Resend](https://resend.com).
- SEO: meta tags, `hreflang`, sitemap, robots, imazh Open Graph i gjeneruar automatikisht, të dhëna të strukturuara (JSON-LD) dhe favicon.
- Faqe statike (shumë të shpejta), imazhe të optimizuara me `next/image`, fonte pa layout shift.
- Aksesueshmëri: link "kalo te përmbajtja", fokus i dukshëm, kontrast i përmirësuar, respekton `prefers-reduced-motion`.

## Ku ndryshohet përmbajtja

| Çfarë | Skedari |
| --- | --- |
| Emaili, rrjetet sociale, projektet (linqe + screenshot) | `src/lib/site.ts` |
| Tekstet shqip / anglisht | `src/dictionaries/sq.ts`, `src/dictionaries/en.ts` |
| Stili | `src/app/globals.css` |
| Fotot e projekteve | `public/work/` (p.sh. `public/work/jela-fashion.webp`) |

## Nisja lokale

```bash
npm install
cp .env.example .env.local   # plotëso vlerat
npm run dev                  # http://localhost:3000
```

## Publikimi në Vercel

1. Importo repon në [vercel.com/new](https://vercel.com/new).
2. Te *Environment Variables* shto `NEXT_PUBLIC_SITE_URL`, `RESEND_API_KEY` dhe `CONTACT_TO_EMAIL`.
3. Deploy. Çdo `git push` publikohet automatikisht.
