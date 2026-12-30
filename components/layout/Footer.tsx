import { Container } from "@/components/ui/Container";
import { EmailLink } from "@/components/ui/EmailLink";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { siteConfig } from "@/lib/site";

const footerLinks = [
  { href: siteConfig.resumeUrl, label: "Resume (PDF)" },
  { href: siteConfig.linkedinUrl, label: "LinkedIn" },
  { href: siteConfig.githubUrl, label: "GitHub" },
];

const linkClassName = "inline-block py-2 font-semibold underline decoration-1 hover:text-signal hover:decoration-2";

export function Footer() {
  return (
    <footer className="on-slab flex-auto bg-slab text-on-slab" id="contact">
      <Container className="flex flex-wrap items-baseline justify-between gap-x-16 gap-y-6 py-12 sm:py-16">
        <h2 className="heading heading-md">Contact</h2>
        <div className="flex flex-wrap items-baseline gap-x-8 gap-y-1">
          <EmailLink className={linkClassName} email={siteConfig.email}>
            {siteConfig.email}
          </EmailLink>
          {footerLinks.map((link) => (
            <ExternalLink key={link.label} className={linkClassName} href={link.href}>
              {link.label}
            </ExternalLink>
          ))}
          <p className="py-2 text-on-slab-quiet">Dallas, Texas</p>
        </div>
      </Container>
    </footer>
  );
}
