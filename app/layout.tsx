import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Mono } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { sharePreview } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";
import "@/styles/globals.css";

// The width axis draws the condensed headings and the normal-width text from one file. The stand-in fonts for each
// width are in globals.css, because the automatic one only fits the normal width.
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
  adjustFontFallback: false,
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: "%s | Ryan Whitcomb",
  },
  description: siteConfig.description,
  keywords: [
    "Ryan Whitcomb",
    "Salesforce solutions engineer",
    "Salesforce consultant",
    "Omnistudio consultant",
    "Omnistudio solution architect",
    "Salesforce Experience Cloud",
    "Omniscripts",
    "Agentforce",
    "Salesforce Flow",
    "Next.js",
    "Claude Code",
    "AI-assisted workflows",
  ],
  authors: [{ name: siteConfig.name }],
  ...sharePreview({ title: siteConfig.title, description: siteConfig.description, path: "/" }),
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#16191c" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${archivo.variable} ${plexMono.variable}`}>
      <body className="flex flex-col">
        <a
          href="#main-content"
          className="button button-solid sr-only focus:not-sr-only focus:fixed! focus:left-4! focus:top-4! focus:z-[100] focus:px-6! focus:py-3!"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main-content" tabIndex={-1} className="focus:outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
