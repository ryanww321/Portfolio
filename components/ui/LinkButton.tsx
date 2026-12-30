import Link from "next/link";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { opensInNewTab } from "@/lib/links";
import { cn } from "@/lib/utils";

type LinkButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "line";
  className?: string;
};

export function LinkButton({ href, children, variant = "line", className }: LinkButtonProps) {
  const classes = cn("button", variant === "solid" ? "button-solid" : "button-line", className);

  if (opensInNewTab(href)) {
    return (
      <ExternalLink className={classes} href={href}>
        {children}
      </ExternalLink>
    );
  }

  return (
    <Link className={classes} href={href}>
      {children}
    </Link>
  );
}
