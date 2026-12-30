import type { Metadata } from "next";
import { CertificationList, EducationList } from "@/components/home/CertificationList";
import { ExperienceList } from "@/components/home/ExperienceList";
import { GuidedFlow } from "@/components/home/GuidedFlow";
import { Hero } from "@/components/home/Hero";
import { Container } from "@/components/ui/Container";
import { FactsBar } from "@/components/work/FactsBar";
import { ProjectCard, ProjectGrid } from "@/components/work/ProjectCard";
import { homeFacts, projects } from "@/data/projects";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <GuidedFlow />
      <FactsBar facts={homeFacts} label="Results" />

      <section id="work">
        <Container className="flex flex-col gap-9 py-14 sm:py-24">
          <h2 className="heading heading-lg">Work</h2>
          <ProjectGrid>
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </ProjectGrid>
        </Container>
      </section>

      <section className="bg-soft forced-colors:border-y" id="experience">
        <Container className="flex flex-col gap-8 py-14 sm:py-20">
          <h2 className="heading heading-lg">Experience</h2>
          <ExperienceList />
        </Container>
      </section>

      <section id="certifications">
        <Container className="grid gap-x-10 gap-y-12 py-14 sm:py-20 md:grid-cols-2">
          <div className="flex flex-col gap-5">
            <h2 className="heading text-[2.75rem]">Salesforce certifications</h2>
            <CertificationList />
          </div>
          <div className="flex flex-col gap-5">
            <h2 className="heading text-[2.75rem]">Education</h2>
            <EducationList />
          </div>
        </Container>
      </section>
    </>
  );
}
