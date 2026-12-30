import { Container } from "@/components/ui/Container";
import type { WorkRow } from "@/lib/types";
import { cn } from "@/lib/utils";

type SplitSectionProps = {
  title: string;
  children: React.ReactNode;
  band?: boolean;
};

/** A section with its heading beside the text on wide screens and above it on narrow ones. */
export function SplitSection({ title, children, band = false }: SplitSectionProps) {
  return (
    <section className={cn(band && "bg-soft forced-colors:border-y")}>
      <Container className="grid gap-x-20 gap-y-6 py-14 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]">
        <h2 className="heading heading-md">{title}</h2>
        <div className="min-w-0 max-w-[44rem]">{children}</div>
      </Container>
    </section>
  );
}

export function WorkRows({ rows }: { rows: WorkRow[] }) {
  return (
    <dl className="border-b-3 border-ink">
      {rows.map((row) => (
        <div key={row.title} className="grid gap-x-6 gap-y-1 border-t border-ink py-4.5 sm:grid-cols-[12rem_minmax(0,1fr)]">
          <dt className="text-xl font-bold leading-snug">{row.title}</dt>
          <dd className="text-pretty">{row.text}</dd>
        </div>
      ))}
    </dl>
  );
}
