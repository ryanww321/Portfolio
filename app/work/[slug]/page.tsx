import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyPage } from "@/components/work/CaseStudyPage";
import { EmployerPage } from "@/components/work/EmployerPage";
import { caseStudies, getCaseStudy } from "@/data/projects";
import { getWorkExperience, workExperience } from "@/data/workExperience";
import { sharePreview } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

type WorkPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return [...workExperience, ...caseStudies].map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: WorkPageProps): Promise<Metadata> {
  const { slug } = await params;
  const work = getWorkExperience(slug);
  const study = getCaseStudy(slug);

  if (!work && !study) {
    return {};
  }

  const title = work?.company ?? study?.title ?? "";
  const description = work ? `Ryan Whitcomb, ${work.role} at ${work.company}. ${work.description}` : (study?.description ?? "");
  const path = `/work/${slug}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    ...sharePreview({ title: `${title} | ${siteConfig.name}`, description, path }),
  };
}

export default async function WorkPage({ params }: WorkPageProps) {
  const { slug } = await params;
  const work = getWorkExperience(slug);

  if (work) {
    return <EmployerPage work={work} />;
  }

  const study = getCaseStudy(slug);

  if (study) {
    return <CaseStudyPage study={study} />;
  }

  notFound();
}
