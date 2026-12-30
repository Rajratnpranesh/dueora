import type { Metadata } from "next";
import { Section, SectionHeading } from "@/components/ui/primitives";
import { Trust } from "@/components/sections/Trust";
import { CtaBand } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  title: "Trust & security",
  description:
    "How Dueora approaches compliance, governance and security: deterministic policy controls, human review for sensitive decisions and full audit trails.",
  alternates: { canonical: "./trust" },
};

const governance = [
  ["AI proposes", "Language models help understand what a customer is saying and suggest the next appropriate step."],
  ["Policy decides", "A deterministic policy engine — rules, not a model — determines whether that step is permitted for this account, on this channel, at this time."],
  ["People review", "Disputes, hardship, bankruptcy indicators and anything uncertain go to a person. Automation stops until they decide."],
  ["Everything is recorded", "Each decision is stored with its inputs and the rule it passed, so it can be explained later."],
] as const;

export default function Page() {
  return (
    <>
      <Trust full />
      <Section labelledBy="governance-title">
        <SectionHeading
          id="governance-title"
          title="How the AI is kept inside the lines."
          lead="In a regulated setting, an AI system should never be the last word on what is allowed."
        />
        <ol className="mt-12 grid gap-px overflow-hidden rounded-lg border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
          {governance.map(([name, body]) => (
            <li key={name} className="bg-ivory p-7">
              <h3 className="text-2xl font-semibold tracking-tight">{name}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{body}</p>
            </li>
          ))}
        </ol>
      </Section>
      <CtaBand />
    </>
  );
}
