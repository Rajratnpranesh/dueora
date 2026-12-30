import { Section, SectionHeading } from "@/components/ui/primitives";

const disciplines = [
  "Applied artificial intelligence",
  "Consumer lending and servicing experience",
  "Voice AI",
  "Enterprise systems integration",
  "Agentic workflows",
  "Compliance-oriented automation",
  "Machine learning infrastructure",
] as const;

export function About({ full = false }: { full?: boolean }) {
  return (
    <Section labelledBy="about-title" id="company">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div>
          <SectionHeading
            id="about-title"
            as={full ? "h1" : "h2"}
            title="Built by people who understand AI and financial operations."
          />
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
            Collecting money should not come at the expense of someone&apos;s financial future. We think
            businesses recover more when people are given better ways to pay — and that the technology to
            do it well has only just arrived.
          </p>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted">
            Dueora is early. We are looking for a small number of design partners to build with, measure
            honestly, and hold us to the standard this industry deserves.
          </p>
        </div>
        <div>
          <p className="label-mono text-mint-deep">The founding vision combines</p>
          <ul className="mt-4 border-t border-ink/15">
            {disciplines.map((d) => (
              <li key={d} className="border-b border-ink/15 py-3.5 text-xl font-medium tracking-tight">
                {d}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
