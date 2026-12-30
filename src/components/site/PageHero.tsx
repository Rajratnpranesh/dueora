import type { ReactNode } from "react";
import { Container } from "@/components/ui/primitives";

export function PageHero({
  kicker,
  title,
  lead,
  children,
}: {
  kicker: string;
  title: ReactNode;
  lead: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="pb-16 pt-14 sm:pb-24 sm:pt-20">
      <Container>
        <p className="label-mono mb-6 text-mint-deep">{kicker}</p>
        <h1 className="display t-section max-w-5xl">{title}</h1>
        <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">{lead}</p>
        {children && <div className="mt-9 flex flex-wrap gap-3">{children}</div>}
      </Container>
    </section>
  );
}
