import { Container } from "@/components/ui/Container";
import { EmailLink } from "@/components/ui/EmailLink";
import { LinkButton } from "@/components/ui/LinkButton";
import { FactsBar } from "@/components/work/FactsBar";
import { PageIntro } from "@/components/work/PageIntro";
import { ProjectCard, ProjectGrid } from "@/components/work/ProjectCard";
import { SplitSection, WorkRows } from "@/components/work/SplitSection";
import { getProject } from "@/data/projects";
import type { WorkExperience } from "@/data/workExperience";
import { siteConfig } from "@/lib/site";

export function EmployerPage({ work }: { work: WorkExperience }) {
  const projects = (work.projectIds ?? []).map(getProject);

  return (
    <>
      <PageIntro title={work.company}>
        <p>
          <span className="font-bold">{work.role}</span>{" "}
          <span className="block font-mono text-lg text-quiet">
            {work.startDate} to {work.endDate}
          </span>
        </p>
        <p>{work.description}</p>
      </PageIntro>

      {work.facts ? <FactsBar facts={work.facts} label="Facts" /> : null}

      {projects.length ? (
        <section>
          <Container className="flex flex-col gap-9 pb-14 pt-4 sm:pb-20">
            <h2 className="heading heading-md">Projects</h2>
            <ProjectGrid>
              {projects.map((project) => (
                <ProjectCard key={project.id} linked={!project.href.startsWith(`/work/${work.slug}`)} project={project} />
              ))}
            </ProjectGrid>
          </Container>
        </section>
      ) : null}

      <SplitSection band title={projects.length ? `More at ${work.company.replace(/ /g, "\u00a0")}` : "What I did"}>
        <WorkRows rows={work.rows} />
      </SplitSection>

      <SplitSection title="Tools">
        <div className="flex flex-col items-start gap-9">
          <ul className="flex flex-wrap gap-2 font-mono text-base">
            {work.tools.map((tool) => (
              <li key={tool} className="border-2 border-ink px-3 py-1.5 leading-snug">
                {tool}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3">
            <EmailLink className="button button-solid" email={siteConfig.email} subject={`Your work at ${work.company}`}>
              Email me about this
            </EmailLink>
            <LinkButton href="/#work">See the rest of my work</LinkButton>
          </div>
        </div>
      </SplitSection>
    </>
  );
}
