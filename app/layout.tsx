import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist_Mono, Instrument_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { SiteNav } from "@/components/home/SiteNav";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { sharePreview } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";
import "@/styles/globals.css";

const bodyFont = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const displayFont = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-display-face",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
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
    { media: "(prefers-color-scheme: light)", color: "#f6f8fb" },
    { media: "(prefers-color-scheme: dark)", color: "#0a1020" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${bodyFont.variable} ${displayFont.variable} ${geistMono.variable}`}>
      <body className="bg-background text-foreground antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-brand-foreground"
        >
          Skip to content
        </a>
        <header>
          <Container size="page">
            <SiteNav />
          </Container>
        </header>
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
