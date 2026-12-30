import Link from "next/link";
import type { AnchorHTMLAttributes } from "react";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { opensInNewTab } from "@/lib/links";
import { cn } from "@/lib/utils";

type LinkButtonVariant = "primary" | "secondary" | "ghost";

type LinkButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href?: string;
  children: React.ReactNode;
  variant?: LinkButtonVariant;
  disabledLabel?: string;
};

const variantClasses: Record<LinkButtonVariant, string> = {
  primary: "border-brand bg-brand text-brand-foreground hover:bg-brand/90",
  secondary: "border-border bg-card text-foreground hover:border-foreground/25",
  ghost: "border-transparent bg-transparent text-muted hover:text-foreground",
};

export function linkButtonClassName(variant: LinkButtonVariant = "secondary", className?: string) {
  return cn(
    "inline-flex h-11 items-center justify-center rounded-md border px-5 text-sm font-semibold transition focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    variantClasses[variant],
    className,
  );
}

export function LinkButton({
  href,
  children,
  variant = "secondary",
  disabledLabel = "Coming soon",
  className,
  ...props
}: LinkButtonProps) {
  const classes = linkButtonClassName(variant, className);

  if (!href) {
    return (
      <span className={cn(classes, "cursor-not-allowed opacity-55")} aria-disabled="true">
        {disabledLabel}
      </span>
    );
  }

  if (opensInNewTab(href)) {
    return (
      <ExternalLink className={classes} href={href} {...props}>
        {children}
      </ExternalLink>
    );
  }

  // mailto: and tel: links go straight to the browser rather than through the client-side router.
  if (!href.startsWith("/") && !href.startsWith("#")) {
    return (
      <a className={classes} href={href} {...props}>
        {children}
      </a>
    );
  }

  return (
    <Link className={classes} href={href} {...props}>
      {children}
    </Link>
  );
}
