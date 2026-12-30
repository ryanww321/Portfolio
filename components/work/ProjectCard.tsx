import Link from "next/link";
import { HeadingText } from "@/components/ui/HeadingText";
import { Drawing } from "@/components/work/Drawing";
import type { Project } from "@/lib/types";

type ProjectCardProps = {
  project: Project;
  /** False where the card is already on the page that its link would open. */
  linked?: boolean;
};

export function ProjectCard({ project, linked = true }: ProjectCardProps) {
  return (
    <article className="group relative flex scroll-mt-8 flex-col gap-3.5" id={linked ? undefined : project.id}>
      <div
        className={`border-t-[6px] border-ink bg-soft p-2 forced-colors:border sm:p-4 ${linked ? "group-hover:bg-tint" : ""}`}
      >
        <Drawing name={project.drawing} />
      </div>
      <h3 className="heading order-2 text-[2.125rem] leading-[1.02]! sm:text-[2.5rem]">
        {linked ? (
          <Link
            className="no-underline decoration-3 after:absolute after:inset-0 group-hover:underline focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:outline-offset-4 focus-visible:after:outline-ink"
            href={project.href}
          >
            <HeadingText>{project.title}</HeadingText>
          </Link>
        ) : (
          <HeadingText>{project.title}</HeadingText>
        )}
      </h3>
      {linked ? <p className="order-1 text-[1.0625rem] leading-snug text-quiet">{project.context}</p> : null}
      <p className="order-3 max-w-[34rem] text-pretty">{project.summary}</p>
    </article>
  );
}

export function ProjectGrid({ children }: { children: React.ReactNode }) {
  return <div className="grid gap-x-10 gap-y-14 md:grid-cols-2">{children}</div>;
}
