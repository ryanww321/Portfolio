import { EmailLink } from "@/components/ui/EmailLink";
import { LinkButton, linkButtonClassName } from "@/components/ui/LinkButton";
import { siteConfig } from "@/lib/site";

export function Hero() {
  return (
    <section className="hero-enter flex max-w-3xl flex-col gap-6 pt-6 sm:pt-10">
      <p className="inline-flex items-center gap-2 text-sm text-muted">
        <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-500" />
        Solutions Engineer at JC Davis Power
      </p>
      <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-foreground text-balance sm:text-5xl lg:text-[3.25rem]">
        Salesforce solutions engineer with six years of <span className="text-brand">Salesforce and Omnistudio</span> delivery, building with
        AI-assisted workflows.
      </h1>
      <p className="max-w-2xl text-lg leading-relaxed text-muted text-pretty">
        I take Salesforce changes from discovery and data model through to Production. Before JC Davis, as a Senior Salesforce Consultant and
        Omnistudio Solution Architect, I designed guided Omniscripts, Experience Cloud portals, and the data architecture under them. I also
        freelanced on SwiftPass in Next.js and Supabase.
      </p>
      <div className="flex flex-wrap gap-3">
        {siteConfig.email ? (
          <EmailLink className={linkButtonClassName("primary")} email={siteConfig.email}>
            Email me
          </EmailLink>
        ) : (
          <LinkButton href={siteConfig.linkedinUrl} variant="primary">
            Message me on LinkedIn
          </LinkButton>
        )}
        <LinkButton href={siteConfig.resumeUrl}>Resume (PDF)</LinkButton>
        <LinkButton href={siteConfig.githubUrl}>GitHub</LinkButton>
      </div>
    </section>
  );
}
