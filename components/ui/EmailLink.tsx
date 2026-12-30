"use client";

import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

// Height of the note plus its gap from the link, in pixels.
const NOTE_SPACE = 34;
const NOTE_DURATION = 5000;
// Matches the note's fade, so the text doesn't vanish while it fades out.
const NOTE_FADE = 200;

type EmailLinkProps = {
  email: string;
  children: ReactNode;
  className?: string;
};

/**
 * A mailto link that also copies the address and shows it.
 *
 * A plain mailto link does nothing visible for a visitor with no mail app set up (anyone on webmail, for
 * example), so every click shows the address, copied to the clipboard when the browser allows it. The mailto
 * still opens the visitor's mail app when they have one.
 */
export function EmailLink({ email, children, className }: EmailLinkProps) {
  const [visible, setVisible] = useState(false);
  const [outcome, setOutcome] = useState<"copied" | "not-copied" | null>(null);
  const [below, setBelow] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function showNote(copied: boolean) {
    window.clearTimeout(timer.current);
    // A frame after the old text was cleared, so screen readers announce a repeat click too.
    window.requestAnimationFrame(() => {
      setOutcome(copied ? "copied" : "not-copied");
      setVisible(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(hideNote, NOTE_DURATION);
    });
  }

  function hideNote() {
    setVisible(false);
    timer.current = window.setTimeout(() => setOutcome(null), NOTE_FADE);
  }

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    // Above the link, where it can't cover the buttons that wrap below it on a phone, unless there is no room.
    setBelow(event.currentTarget.getBoundingClientRect().top < NOTE_SPACE);
    setOutcome(null);

    // The click's default action (opening the mail app) is left alone; this only adds feedback.
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(email).then(
        () => showNote(true),
        () => showNote(false),
      );
    } else {
      showNote(false);
    }
  }

  return (
    <span className="relative inline-flex">
      <a className={className} href={`mailto:${email}`} onClick={handleClick}>
        {children}
      </a>
      {/* Hidden with opacity alone: visibility or display would take the live region away from screen readers. */}
      <span
        className={cn(
          "absolute left-0 z-20 whitespace-nowrap rounded-md border border-border bg-card px-3 py-1 text-xs text-muted shadow-sm transition-opacity duration-200",
          below ? "top-full mt-1" : "bottom-full mb-1",
          visible ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        role="status"
      >
        {outcome ? (
          <>
            {outcome === "copied" ? "Copied " : "Email "}
            <span className="select-all font-medium text-foreground">{email}</span>
          </>
        ) : null}
      </span>
    </span>
  );
}
