import { Container } from "@/components/ui/Container";
import { HeadingText } from "@/components/ui/HeadingText";

export function PageIntro({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <Container className="flex flex-col gap-7 pb-10 pt-8 sm:pb-14 sm:pt-14">
        <h1 className="heading heading-xl">
          <HeadingText>{title}</HeadingText>
        </h1>
        <div className="flex max-w-[47.5rem] flex-col gap-3 text-[1.375rem] leading-normal text-pretty">{children}</div>
      </Container>
    </section>
  );
}
