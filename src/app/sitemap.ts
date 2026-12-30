import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const paths = [
  "",
  "/platform",
  "/solutions/financial-institutions",
  "/solutions/collection-agencies",
  "/solutions/small-businesses",
  "/solutions/individuals",
  "/integrations",
  "/trust",
  "/company",
  "/contact",
  "/faq",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly", priority: p === "" ? 1 : 0.6 }));
}
