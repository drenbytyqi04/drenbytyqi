import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["sq", "en"].map((lang) => ({
    url: `${site.url}/${lang}`,
    changeFrequency: "monthly",
    priority: lang === "sq" ? 1 : 0.9,
    alternates: { languages: { sq: `${site.url}/sq`, en: `${site.url}/en` } },
  }));
}
