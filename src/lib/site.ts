/**
 * Të dhënat e faqes. Ndrysho vetëm këtu: emaili, rrjetet sociale dhe projektet.
 * Site data — edit this file to update contact details, socials and projects.
 */

export const site = {
  name: "Dren Bytyqi",
  brand: "Dren.dev",
  /** Domain-i final, p.sh. https://dren.dev — përdoret për SEO dhe Open Graph. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  location: "Prishtinë, Kosovë",
  /** Emaili publik që shfaqet në faqe. TODO: vendos emailin tënd. */
  email: "",
  socials: [
    // TODO: vendos linqet e vërteta. Ikonat pa `href` nuk shfaqen.
    { label: "Instagram", short: "IG", href: "" },
    { label: "Facebook", short: "f", href: "" },
    { label: "LinkedIn", short: "in", href: "" },
    { label: "Behance", short: "Bē", href: "" },
  ],
} as const;

export type Project = {
  slug: string;
  title: string;
  /** Linku i faqes live. Bosh = shfaqet si "Së shpejti". */
  url: string;
  /** Screenshot në /public/work/, p.sh. "/work/jela-fashion.webp". Bosh = mockup me ngjyrat më poshtë. */
  image: string;
  bg: string;
  accent: string;
  tags: string[];
};

// TODO: shto `url` dhe `image` për çdo projekt.
export const projects: Project[] = [
  { slug: "jela-fashion", title: "Jela Fashion", url: "", image: "", bg: "#e9d5dc", accent: "#c2185b", tags: ["E-commerce", "Next.js", "Supabase"] },
  { slug: "premium-residence", title: "Premium Residence", url: "", image: "", bg: "#d8d2c8", accent: "#b3261e", tags: ["Real estate", "Webflow"] },
  { slug: "germanwithpoema", title: "Germanwithpoema", url: "", image: "", bg: "#dfe6f5", accent: "#1f3fbf", tags: ["Education", "Website"] },
  { slug: "driton-selmani", title: "Driton Selmani", url: "", image: "", bg: "#2c2c2e", accent: "#111111", tags: ["Artist", "Portfolio"] },
  { slug: "gatex", title: "Gatex", url: "", image: "", bg: "#d9eadf", accent: "#0f6b3a", tags: ["Business", "Website"] },
];
