import type { Metadata } from "next";
import { LinkButton } from "@/components/ui/LinkButton";
import { PageIntro } from "@/components/work/PageIntro";

export const metadata: Metadata = {
  title: "Page not found",
  description: "There is no page at this address.",
};

export default function NotFound() {
  return (
    <PageIntro title="Page not found">
      <p>There is no page at this address.</p>
      <div className="mt-4 flex flex-wrap gap-3 text-lg">
        <LinkButton href="/" variant="solid">
          Go to the home page
        </LinkButton>
        <LinkButton href="/#work">See my work</LinkButton>
      </div>
    </PageIntro>
  );
}
