import type { Metadata } from "next";
import { PageHero } from "@/components/site/PageHero";
import { ButtonLink, Section, SectionHeading } from "@/components/ui/primitives";
import { OmnichannelStudio } from "@/components/experiences/OmnichannelStudio";
import { Trust } from "@/components/sections/Trust";
import { Integrations } from "@/components/sections/Integrations";
import { CtaBand } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  title: "Collection agencies",
  description:
    "An intelligence layer for collection agencies: routine outreach handled within your policies, exceptions routed to your team with context, and your system of record left in place.",
  alternates: { canonical: "./solutions/collection-agencies" },
};

const changes = [
  {
    title: "Routine work runs itself",
    body: "Reminders, follow-ups, balance questions and payment-plan conversations are handled across voice, SMS, email and chat — inside contact windows and frequency limits you approve.",
  },
  {
    title: "Your collectors get the hard cases",
    body: "Disputes, hardship and anything unclear are routed to a person with the full history attached, so experienced staff spend their time where judgment matters.",
  },
  {
    title: "Your platform stays where it is",
    body: "Dueora connects to your collection software by API, webhook or batch file. It reads accounts, acts, and writes outcomes back. No migration project.",
  },
] as const;

export default function Page() {
  return (
    <>
      <PageHero
        kicker="For collection agencies"
        title="Give your operation more reach without adding headcount."
        lead="Dueora is designed to work as technology inside your licensed operation: your accounts, your policies, your system of record — with an orchestration layer handling the repetitive work around them."
      >
        <ButtonLink href="/contact">Become a design partner</ButtonLink>
        <ButtonLink href="/platform" variant="secondary">
          Explore the platform
        </ButtonLink>
      </PageHero>

      <Section tone="dim" labelledBy="agency-title">
        <SectionHeading id="agency-title" title="What changes, and what doesn't." />
        <ul className="mt-12 grid gap-px overflow-hidden rounded-lg border border-ink/10 bg-ink/10 lg:grid-cols-3">
          {changes.map((c) => (
            <li key={c.title} className="bg-ivory-dim p-7 sm:p-8">
              <h3 className="text-2xl font-semibold tracking-tight">{c.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{c.body}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted">
          Under a technology engagement, your agency remains the licensed party and remains responsible
          for its collection activity. Dueora does not currently hold collection licenses.
        </p>
      </Section>

      <OmnichannelStudio />
      <Trust />
      <Integrations />
      <CtaBand />
    </>
  );
}
