import { Container } from "@/components/ui/Container";
import type { Fact } from "@/lib/types";

/** The black band of numbers. */
export function FactsBar({ facts, label }: { facts: Fact[]; label: string }) {
  return (
    <section aria-label={label} className="on-slab bg-slab text-on-slab print:border-y-2 print:border-ink forced-colors:border-y">
      <Container>
        <dl className="grid gap-x-10 gap-y-7 py-10 sm:grid-cols-[repeat(auto-fit,minmax(13.5rem,1fr))]">
          {facts.map((fact) => (
            <div key={fact.label} className="flex flex-col-reverse justify-end gap-1.5">
              <dt className="max-w-[17.5rem] text-[1.0625rem] leading-snug text-balance text-on-slab-quiet">{fact.label}</dt>
              <dd className="heading text-[3.5rem] text-signal">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
