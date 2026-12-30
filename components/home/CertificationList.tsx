import { ExternalLink } from "@/components/ui/ExternalLink";
import { education, salesforceCertifications } from "@/data/certifications";

type CredentialRowProps = {
  title: string;
  detail?: string;
  year?: string;
  href?: string;
};

function CredentialRow({ title, detail, year, href }: CredentialRowProps) {
  return (
    <li className="flex items-baseline justify-between gap-4 border-t border-ink py-2.5 text-[1.1875rem] leading-snug">
      <div>
        {href ? (
          <ExternalLink className="inline-block py-1 font-bold underline decoration-1 hover:text-link-hover hover:decoration-2" href={href}>
            {title}
          </ExternalLink>
        ) : (
          <span className="inline-block py-1 font-bold">{title}</span>
        )}
        {detail ? <span className="block pb-1">{detail}</span> : null}
      </div>
      {year ? <span className="shrink-0 font-mono text-base text-quiet">{year}</span> : null}
    </li>
  );
}

export function CertificationList() {
  return (
    <ul>
      {salesforceCertifications.map((item) => (
        <CredentialRow key={item.title} href={item.credentialUrl} title={item.title} year={item.issued} />
      ))}
    </ul>
  );
}

export function EducationList() {
  return (
    <ul>
      {education.map((item) => (
        <CredentialRow key={item.title} detail={item.school} href={item.credentialUrl} title={item.title} year={item.year} />
      ))}
    </ul>
  );
}
