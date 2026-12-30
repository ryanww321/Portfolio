import Link from "next/link";
import { workExperience } from "@/data/workExperience";

export function ExperienceList() {
  return (
    <ul className="border-b-3 border-ink">
      {workExperience.map((work) => (
        <li
          key={work.slug}
          className="group relative grid items-baseline gap-x-10 gap-y-1.5 border-t-3 border-ink pb-6 pt-5 md:grid-cols-2 lg:grid-cols-3"
        >
          <h3 className="heading text-[2rem] leading-[1.05]!">
            <Link
              className="no-underline decoration-3 after:absolute after:inset-0 group-hover:underline focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:outline-offset-2 focus-visible:after:outline-ink"
              href={`/work/${work.slug}`}
            >
              {work.company}
            </Link>
          </h3>
          <p>
            <span className="block text-[1.1875rem] font-bold leading-snug">{work.role}</span>
            <span className="font-mono text-base text-quiet">
              {work.startDate} to {work.endDate}
            </span>
          </p>
          <p className="text-pretty md:col-span-2 lg:col-span-1">{work.summary}</p>
        </li>
      ))}
    </ul>
  );
}
