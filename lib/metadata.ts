import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

const shareImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: siteConfig.title,
};

// Next.js replaces a parent's whole `openGraph` and `twitter` objects when a page sets its own, so a page that wants
// its own link preview has to repeat the shared fields too.
export function sharePreview({ title, description, path }: { title: string; description: string; path: string }) {
  return {
    openGraph: {
      title,
      description,
      url: path,
      siteName: siteConfig.name,
      locale: "en_US",
      type: "website",
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [shareImage],
    },
  } satisfies Metadata;
}
