import { getCaseStudy, getProject } from "@/data/projects";
import { getWorkExperience } from "@/data/workExperience";
import { renderShareImage, shareImageSize } from "@/lib/shareImage";

export { generateStaticParams } from "./page";

export const size = shareImageSize;
export const contentType = "image/png";

export default async function WorkOpengraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const work = getWorkExperience(slug);

  if (work) {
    return renderShareImage({ title: work.company, detail: work.role });
  }

  const study = getCaseStudy(slug);

  return renderShareImage({ title: study?.title ?? "Work", detail: study ? getProject(study.projectId).context : "" });
}
