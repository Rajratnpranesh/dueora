import { Container } from "@/components/ui/primitives";

export function LegalDraft({
  title,
  intro,
  sections,
}: {
  title: string;
  intro: string;
  sections: readonly (readonly [string, string])[];
}) {
  return (
    <Container className="py-16 sm:py-24">
      <div className="max-w-3xl">
        <p role="note" className="rounded-md border border-gold bg-gold/15 p-4 text-[15px] font-medium leading-relaxed">
          Draft — not in effect. This document is a placeholder outline and requires legal review before
          publication. It does not describe binding terms or actual data practices.
        </p>
        <h1 className="display mt-10 text-5xl sm:text-6xl">{title}</h1>
        <p className="mt-6 text-lg leading-relaxed text-muted">{intro}</p>
        <div className="mt-12 space-y-10">
          {sections.map(([heading, body]) => (
            <section key={heading}>
              <h2 className="text-2xl font-semibold tracking-tight">{heading}</h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-ink/80">{body}</p>
            </section>
          ))}
        </div>
      </div>
    </Container>
  );
}
