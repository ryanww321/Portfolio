"use client";

import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

// Height of the note plus its gap from the link, in pixels.
const NOTE_SPACE = 44;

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
  // Kept after the note hides, so the text doesn't vanish while it fades out.
  const [copied, setCopied] = useState<boolean | null>(null);
  const [above, setAbove] = useState(false);
  const hideTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(hideTimer.current), []);

  function showNote(wasCopied: boolean) {
    setCopied(wasCopied);
    setVisible(true);
    window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => setVisible(false), 5000);
  }

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    // Below the link unless that would be off-screen, as it is for the footer or a button at the screen's edge.
    setAbove(event.currentTarget.getBoundingClientRect().bottom + NOTE_SPACE > window.innerHeight);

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
      <span
        className={cn(
          "absolute left-0 z-20 whitespace-nowrap rounded-md border border-border bg-card px-3 py-1.5 text-xs text-muted shadow-sm transition-[opacity,visibility] duration-200",
          above ? "bottom-full mb-2" : "top-full mt-2",
          visible ? "visible opacity-100" : "invisible opacity-0",
        )}
        role="status"
      >
        {copied !== null ? (
          <>
            {copied ? "Copied " : "Email "}
            <span className="select-all font-medium text-foreground">{email}</span>
          </>
        ) : null}
      </span>
    </span>
  );
}
