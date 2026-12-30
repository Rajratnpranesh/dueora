import { ArrowRight } from "lucide-react";
import { ButtonLink, Section, SectionHeading } from "@/components/ui/primitives";
import { ComplianceJourney } from "@/components/experiences/ComplianceJourney";

export const controlGroups = [
  {
    title: "Customer protections",
    controls: [
      ["Identity verification", "Confirm who we are speaking with before any account detail is discussed."],
      ["Communication permissions", "Contact only through channels the customer and the client have permitted."],
      ["Contact timing and frequency controls", "Enforce contact windows and attempt limits before each outreach."],
      ["Opt-out management", "Honor stop and do-not-contact requests across every channel."],
      ["Account eligibility checks", "Hold accounts that should not be worked until a person has reviewed them."],
    ],
  },
  {
    title: "Oversight and accountability",
    controls: [
      ["Dispute and bankruptcy escalation", "Stop automation and route to a qualified reviewer."],
      ["Approved payment authorization", "Payments and arrangements stay inside client-approved terms."],
      ["Human-in-the-loop workflows", "Sensitive decisions are made by people, with the context in front of them."],
      ["Audit trails", "Record each decision, the policy it passed and what was said."],
      ["AI evaluation and quality assurance", "Test conversations and decisions against defined standards, before and after launch."],
    ],
  },
  {
    title: "Data and access",
    controls: [
      ["Role-based access", "People see only what their role requires."],
      ["Tenant isolation", "Each client's data is kept separate from every other client's."],
      ["Encryption", "Protect data in transit and at rest."],
      ["Data retention controls", "Keep data only as long as policy and law require."],
      ["Incident monitoring", "Detect, investigate and report unusual activity."],
    ],
  },
] as const;

export function Trust({ full = false }: { full?: boolean }) {
  // On its own page this section owns the h1, so sub-headings step up one level.
  const H = full ? "h2" : "h3";
  return (
    <Section tone="forest" id="trust" labelledBy="trust-title">
      <SectionHeading
        id="trust-title"
        dark
        as={full ? "h1" : "h2"}
        title="Trust is built into the process."
        lead="Every account action passes the same checkpoints before anything happens. Routine actions go through; exceptions stop and wait for a person."
      />

      <div className="mt-12">
        <ComplianceJourney as={H} />
      </div>

      {full && (
      <div className="mt-14 grid gap-10 lg:grid-cols-3 lg:gap-8">
        {controlGroups.map((g) => (
          <div key={g.title}>
            <H className="label-mono border-b border-ivory/20 pb-3 text-mint">{g.title}</H>
            <dl>
              {g.controls.map(([name, desc]) => (
                <div key={name} className="border-b border-ivory/15 py-4">
                  <dt className="text-[17px] font-medium tracking-tight">{name}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-ivory/60">{desc}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>

      )}

      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        <div className="rounded-lg bg-forest-deep p-6 sm:p-8">
          <H className="text-xl font-semibold tracking-tight">Regulatory considerations</H>
          <p className="mt-3 text-[15px] leading-relaxed text-ivory/70">
            Each implementation is scoped with the client&apos;s compliance and legal teams. Areas such as
            the FDCPA, Regulation F, the TCPA and jurisdiction-specific requirements are treated as
            considerations for implementation and legal review — not as boxes this website can tick on
            anyone&apos;s behalf.
          </p>
        </div>
        <div className="rounded-lg border border-gold/50 p-6 sm:p-8">
          <H className="text-xl font-semibold tracking-tight">What we don&apos;t claim</H>
          <p className="mt-3 text-[15px] leading-relaxed text-ivory/70">
            Dueora is early-stage. We do not currently claim blanket regulatory compliance, SOC 2 or PCI
            certification, or collection licensing. The controls above are design commitments we are
            building toward, and we will share evidence with design partners as it exists.
          </p>
        </div>
      </div>

      {!full && (
        <div className="mt-10">
          <ButtonLink href="/trust" variant="ghost" dark>
            Read more about trust and security <ArrowRight aria-hidden className="h-4 w-4" />
          </ButtonLink>
        </div>
      )}
    </Section>
  );
}
