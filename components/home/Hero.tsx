import { Container } from "@/components/ui/Container";
import { EmailLink } from "@/components/ui/EmailLink";
import { LinkButton } from "@/components/ui/LinkButton";
import { siteConfig } from "@/lib/site";

export function Hero() {
  return (
    <section>
      <Container className="flex flex-col gap-7 pb-12 pt-8 sm:gap-10 sm:pb-16 sm:pt-14">
        <h1 className="heading heading-xl">I take Salesforce systems from data model to Production.</h1>
        <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-7">
          <p className="max-w-[40rem] flex-[1_1_21rem] text-xl leading-normal text-pretty">
            I&apos;m a Solutions Engineer at JC Davis Power, with six years in Salesforce and Omnistudio. I build with Claude Code, and nothing it
            writes reaches Production without an AI review and a person&apos;s approval.
          </p>
          <div className="flex flex-wrap gap-3 *:flex-auto">
            <EmailLink className="button button-solid w-full" email={siteConfig.email}>
              Email me
            </EmailLink>
            <LinkButton href={siteConfig.resumeUrl}>Resume (PDF)</LinkButton>
            <LinkButton href={siteConfig.linkedinUrl}>LinkedIn</LinkButton>
          </div>
        </div>
      </Container>
    </section>
  );
}
