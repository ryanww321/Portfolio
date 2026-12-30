"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { EmailLink } from "@/components/ui/EmailLink";
import { HeadingText } from "@/components/ui/HeadingText";
import { flowReasons, type FlowMatchId } from "@/data/guidedFlow";
import { getProject } from "@/data/projects";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

function getMatch(id: FlowMatchId) {
  if (id === "dealer-com") {
    return {
      context: "Dealer.com",
      title: "About 300 website implementations",
      reason: "Five years of launches, with a team of up to 10 contractors.",
      href: "/work/dealer-com",
    };
  }

  return getProject(id);
}

type PanelRow = {
  label: string;
  value: string;
  status: "known" | "waiting" | "skipped";
};

/**
 * Two questions that end in matching work and a started email. It works like the Omnistudio forms Ryan builds: each
 * answer decides the next question and is carried to the end.
 */
export function GuidedFlow() {
  const [reasonIndex, setReasonIndex] = useState<number | null>(null);
  const [optionIndex, setOptionIndex] = useState<number | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const hasMoved = useRef(false);

  const reason = reasonIndex === null ? null : flowReasons[reasonIndex];
  const option = reason?.next && optionIndex !== null ? reason.next.options[optionIndex] : null;
  const ending = option ?? (reason && !reason.next ? reason : null);
  const matches = (ending?.matches ?? []).map(getMatch);

  // The button that was pressed is gone after each step, so focus moves to the new question or result.
  useEffect(() => {
    if (hasMoved.current) {
      headingRef.current?.focus();
    }
  }, [reasonIndex, optionIndex]);

  function goTo(nextReason: number | null, nextOption: number | null) {
    hasMoved.current = true;
    setReasonIndex(nextReason);
    setOptionIndex(nextOption);
  }

  const question = reason?.next ? reason.next.question : "What would you like to see?";
  const answers = reason?.next ? reason.next.options : flowReasons;

  const panel: PanelRow[] = [
    reason ? { label: "Interest", value: reason.short, status: "known" } : { label: "Interest", value: "asking now", status: "waiting" },
    ...flowReasons.flatMap((item): PanelRow[] => {
      if (!item.next) return [];
      if (!reason) return [{ label: item.next.fact, value: "waiting", status: "waiting" }];
      if (item !== reason) return [{ label: item.next.fact, value: "not needed", status: "skipped" }];
      return [{ label: item.next.fact, value: option?.label ?? "asking now", status: option ? "known" : "waiting" }];
    }),
    ending
      ? { label: "Work", value: matches.length === 1 ? "1 match" : `${matches.length} matches`, status: "known" }
      : { label: "Work", value: "waiting", status: "waiting" },
    { label: "Email", value: ending ? "message ready" : "waiting", status: ending ? "known" : "waiting" },
  ];

  const emailBody = [
    "Hi Ryan,",
    `${ending?.opening} ${matches.length === 1 ? "This stood out" : "These stood out"}: ${matches.map((match) => match.title).join(" / ")}.`,
    "",
  ].join("\n\n");

  return (
    <section aria-labelledby="flow-title" className="needs-script on-accent print:hidden forced-colors:border-y">
      <Container className="flex flex-col gap-7 py-9 sm:py-14">
        <h2 className="heading heading-md" id="flow-title">
          Answer two questions and I&apos;ll show you the work that fits.
        </h2>
        <div className="grid lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)]">
          <div className="flex min-h-[29rem] flex-col gap-6 bg-ground p-6 text-ink forced-colors:border sm:p-10">
            <h3 className="text-[1.625rem] font-bold leading-tight text-balance sm:text-[1.75rem]" ref={headingRef} tabIndex={-1}>
              {ending ? (matches.length === 1 ? "Start with this one." : "Start with these two.") : question}
            </h3>

            {ending ? (
              <>
                <ul className="grid flex-1 content-start gap-6 sm:grid-cols-2">
                  {matches.map((match) => (
                    <li key={match.href} className="flex flex-col gap-2 border-t-4 border-ink pt-3.5">
                      <p className="text-base text-quiet">{match.context}</p>
                      <Link className="heading py-1 text-[2.125rem] leading-[1.08]! underline decoration-2 hover:text-link-hover" href={match.href}>
                        <HeadingText>{match.title}</HeadingText>
                      </Link>
                      <p className="text-[1.0625rem] leading-normal">{match.reason}</p>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                  <EmailLink className="button button-solid" body={emailBody} email={siteConfig.email} subject={ending.subject}>
                    Email me about this
                  </EmailLink>
                  <p className="flex-[1_1_14rem] text-base leading-snug text-quiet">Opens your email app with the message started.</p>
                </div>
              </>
            ) : (
              <div className="grid flex-1 auto-rows-[minmax(3.5rem,1fr)] gap-3">
                {answers.map((answer, index) => (
                  <button
                    key={answer.label}
                    className="cursor-pointer border-2 border-ink bg-ground px-5 py-2.5 text-left text-xl font-semibold leading-tight text-ink hover:bg-ink hover:text-ground"
                    onClick={() => (reasonIndex === null ? goTo(index, null) : goTo(reasonIndex, index))}
                    type="button"
                  >
                    {answer.label}
                  </button>
                ))}
              </div>
            )}

            {reason ? (
              <div className="flex gap-6 font-semibold">
                <button
                  className="min-h-11 cursor-pointer underline hover:text-link-hover"
                  onClick={() => goTo(optionIndex === null ? null : reasonIndex, null)}
                  type="button"
                >
                  Back
                </button>
                <button className="min-h-11 cursor-pointer underline hover:text-link-hover" onClick={() => goTo(null, null)} type="button">
                  Start over
                </button>
              </div>
            ) : null}
          </div>

          <div className="on-slab flex flex-col gap-5 bg-slab p-6 text-on-slab forced-colors:border sm:p-9">
            <h3 className="font-bold">What the flow knows so far</h3>
            <dl>
              {panel.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-[5.75rem_minmax(0,1fr)] items-baseline gap-3 border-t border-slab-rule py-2.5 text-base leading-snug"
                >
                  <dt className={cn(row.status === "skipped" && "text-on-slab-quiet line-through")}>{row.label}</dt>
                  <dd
                    key={row.value}
                    className={cn("font-mono text-[0.9375rem]", row.status === "known" ? "carried text-signal" : "text-on-slab-quiet")}
                  >
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-auto text-base leading-normal text-on-slab-quiet">
              The guided forms I&apos;ve built in Omnistudio work the same way: each answer decides the next question and is carried to the end. Nothing
              here is stored or sent.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
