import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/site";

const paths = ["", "/a-propos", "/poles", "/clubs", "/evenements", "/weekend-cup", "/realisations", "/equipe", "/contact", "/confidentialite", "/mentions-legales"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((p) => ({ url: `${SITE_URL}${p}`, changeFrequency: "monthly", priority: p === "" ? 1 : 0.7 }));
}
