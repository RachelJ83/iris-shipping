import type { MetadataRoute } from "next";
import { casesEn } from "@/content/cases.en";
import { casesZh } from "@/content/cases.zh";
import { locales } from "@/lib/i18n";
import { absoluteUrl } from "@/lib/site";

const staticPaths = [
  "",
  "about",
  "services",
  "fleet",
  "schedule",
  "cases",
  "contact",
  "quote",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const path of staticPaths) {
      const url = absoluteUrl(path ? `/${locale}/${path}` : `/${locale}`);
      entries.push({
        url,
        lastModified: now,
        changeFrequency: path === "schedule" ? "weekly" : "monthly",
        priority: path === "" ? 1 : path === "schedule" || path === "services" ? 0.9 : 0.7,
      });
    }

    const cases = locale === "en" ? casesEn : casesZh;
    for (const item of cases.items) {
      entries.push({
        url: absoluteUrl(`/${locale}/cases/${item.slug}`),
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.6,
      });
    }
  }

  return entries;
}
