import { EmailLink } from "@/components/ui/EmailLink";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { LinkButton } from "@/components/ui/LinkButton";
import { FactsBar } from "@/components/work/FactsBar";
import { PageIntro } from "@/components/work/PageIntro";
import { SplitSection, WorkRows } from "@/components/work/SplitSection";
import type { CaseStudy } from "@/data/projects";
import { siteConfig } from "@/lib/site";

export function CaseStudyPage({ study }: { study: CaseStudy }) {
  return (
    <>
      <PageIntro title={study.title}>
        <p>{study.intro}</p>
      </PageIntro>
      <FactsBar facts={study.facts} label="Project facts" />

      <SplitSection title="The problem">
        <div className="flex flex-col gap-5 text-xl leading-normal text-pretty">
          {study.problem.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </SplitSection>

      <SplitSection band title="What I did">
        <WorkRows rows={study.rows} />
      </SplitSection>

      <SplitSection title={study.outcome?.title ?? "Talk to me about it"}>
        <div className="flex flex-col items-start gap-7">
          {study.outcome ? (
            <p className="text-xl leading-normal text-pretty">
              {study.outcome.text}{" "}
              {study.outcome.link ? (
                <ExternalLink className="font-semibold underline hover:text-link-hover" href={study.outcome.link.href}>
                  {study.outcome.link.label}
                </ExternalLink>
              ) : null}
            </p>
          ) : null}
          <div className="flex flex-wrap gap-3">
            <EmailLink className="button button-solid" email={siteConfig.email} subject={study.emailSubject}>
              Email me about this
            </EmailLink>
            <LinkButton href="/#work">See the rest of my work</LinkButton>
          </div>
        </div>
      </SplitSection>
    </>
  );
}
