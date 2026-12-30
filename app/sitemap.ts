import type { MetadataRoute } from "next";
import { caseStudies } from "@/data/projects";
import { workExperience } from "@/data/workExperience";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteConfig.url, changeFrequency: "monthly", priority: 1 },
    ...[...caseStudies, ...workExperience].map((item) => ({
      url: `${siteConfig.url}/work/${item.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
