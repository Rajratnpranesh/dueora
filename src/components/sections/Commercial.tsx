import { ArrowRight } from "lucide-react";
import { Bullets, ButtonLink, Section, SectionHeading } from "@/components/ui/primitives";

const models = [
  {
    name: "Technology platform",
    body: "For businesses that want AI orchestration, communication and reporting within their existing operations.",
    pricing: "Platform and usage-based fees.",
    nature: "Technology service",
  },
  {
    name: "Performance-based servicing",
    body: "For eligible, authorized engagements where fees may be tied to successfully settled payments.",
    pricing: "Negotiated collection commissions and performance incentives.",
    nature: "Regulated collection activity",
  },
  {
    name: "Enterprise partnership",
    body: "For financial institutions requiring custom integration, private deployment, workflows and dedicated support.",
    pricing: "Scoped per engagement.",
    nature: "Technology service, custom scope",
  },
] as const;

export function EngagementModels() {
  return (
    <Section labelledBy="models-title" id="engagement">
      <SectionHeading
        id="models-title"
        title="Three ways to work together."
        lead="Pricing is agreed with each design partner. What matters first is which kind of relationship fits."
      />
      <ul className="mt-12 grid gap-px overflow-hidden rounded-lg border border-ink/10 bg-ink/10 lg:grid-cols-3">
        {models.map((m) => (
          <li key={m.name} className="flex flex-col bg-ivory p-7 sm:p-8">
            <p className="label-mono text-mint-deep">{m.nature}</p>
            <h3 className="mt-4 text-2xl font-semibold tracking-tight">{m.name}</h3>
            <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted">{m.body}</p>
            <p className="mt-6 border-t border-ink/10 pt-4 text-sm">
              <span className="text-muted">Potential pricing: </span>
              {m.pricing}
            </p>
          </li>
        ))}
      </ul>
      <div className="mt-8 grid items-center gap-6 lg:grid-cols-[1.6fr_auto]">
        <p className="max-w-3xl text-[15px] leading-relaxed text-muted">
          Providing software is different from collecting on someone&apos;s behalf. Technology services put
          Dueora&apos;s tools inside your own licensed operation. Performance-based servicing is a regulated
          collection activity, and is only offered where the required authorization and licensing are in
          place.
        </p>
        <ButtonLink href="/contact">
          Discuss your portfolio <ArrowRight aria-hidden className="h-4 w-4" />
        </ButtonLink>
      </div>
    </Section>
  );
}

const phases = [
  {
    days: "Days 1–30",
    name: "Integrate and launch",
    items: [
      "Understand existing operations",
      "Define pilot portfolio",
      "Establish historical baseline",
      "Complete compliance and security reviews",
      "Connect systems",
      "Launch approved workflows",
    ],
  },
  {
    days: "Days 31–60",
    name: "Measure and optimize",
    items: [
      "Compare with a suitable control group",
      "Measure settled recoveries",
      "Monitor cost per dollar recovered",
      "Review payment completion",
      "Track disputes, complaints and compliance exceptions",
      "Improve workflows based on results",
    ],
  },
  {
    days: "Days 61–90",
    name: "Expand",
    items: [
      "Review pilot economics",
      "Validate operational readiness",
      "Standardize integration",
      "Expand eligible portfolio coverage",
      "Evaluate additional product modules",
    ],
  },
] as const;

export function Pilot() {
  return (
    <Section tone="forest" id="pilot" labelledBy="pilot-title">
      <SectionHeading
        id="pilot-title"
        dark
        title="Start small. Prove the economics. Scale with confidence."
        lead="A proposed approach for design partners: a contained portfolio, a real control group, and a decision at the end based on what was measured."
      />
      <ol className="mt-14 grid gap-10 lg:grid-cols-3 lg:gap-0">
        {phases.map((p, i) => (
          <li key={p.days} className="relative lg:pr-10">
            <div className="flex items-center gap-3">
              <span aria-hidden className="h-3 w-3 rounded-full border-2 border-mint bg-forest" />
              <span aria-hidden className="h-px flex-1 bg-ivory/20" />
              {i === phases.length - 1 && <span aria-hidden className="h-3 w-3 rounded-full bg-mint" />}
            </div>
            <p className="label-mono mt-6 text-mint">{p.days}</p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight">{p.name}</h3>
            <Bullets items={p.items} dark className="mt-5" />
          </li>
        ))}
      </ol>
      <p className="mt-12 max-w-3xl text-sm leading-relaxed text-ivory/55">
        This is a proposed pilot approach, not a guaranteed implementation timeline. Actual schedules
        depend on integration complexity, review cycles and the scope agreed with each partner.
      </p>
    </Section>
  );
}
