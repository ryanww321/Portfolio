import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/site";

const navLinks = [
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#certifications", label: "Certifications" },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header>
      <div aria-hidden="true" className="hazard-stripe" />
      <Container className="flex flex-wrap items-center justify-between gap-x-8 gap-y-1 py-3.5">
        <Link className="heading text-[1.875rem] uppercase leading-[2.75rem]! no-underline hover:text-link-hover" href="/">
          {siteConfig.name}
        </Link>
        <nav aria-label="Main" className="flex flex-wrap gap-x-4 text-[0.9375rem] font-semibold sm:gap-x-7 sm:text-[1.0625rem]">
          {navLinks.map((link) => (
            <Link key={link.href} className="leading-[2.75rem] no-underline hover:text-link-hover hover:underline" href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
      </Container>
    </header>
  );
}
