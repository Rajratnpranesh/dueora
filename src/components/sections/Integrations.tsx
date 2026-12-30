import { DueoraSymbol } from "@/components/site/DueoraWordmark";
import { Section, SectionHeading, StatusTag } from "@/components/ui/primitives";
import { IntegrationVisualizer } from "@/components/experiences/IntegrationVisualizer";

const targets = [
  { name: "QuickBooks", kind: "Accounting" },
  { name: "Xero", kind: "Accounting" },
  { name: "NetSuite", kind: "ERP" },
  { name: "Salesforce", kind: "CRM" },
  { name: "Loan management systems", kind: "Lending" },
  { name: "Legacy collection software", kind: "Servicing" },
  { name: "Payment processors", kind: "Payments" },
  { name: "Custom enterprise systems", kind: "API · file · SFTP" },
] as const;

const onboarding = [
  "Understand the existing operation",
  "Connect a defined group of accounts",
  "Establish baseline metrics",
  "Configure approved workflows",
  "Launch a pilot",
  "Measure results",
  "Expand coverage if warranted",
] as const;

export function Integrations({ full = false }: { full?: boolean }) {
  const H = full ? "h2" : "h3";
  return (
    <Section id="integrations" labelledBy="integrations-title">
      <SectionHeading
        id="integrations-title"
        as={full ? "h1" : "h2"}
        title="Your systems stay. Your operations get smarter."
        lead="No rip-and-replace. Dueora is designed to sit on top of the infrastructure you already trust, so adopting it is an integration — not a migration."
      />

      {/* Layer diagram */}
      <div className="mt-14">
        <div className="on-forest relative rounded-lg bg-forest px-6 py-6 text-ivory sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <DueoraSymbol tone="dark" />
              <p className="text-lg font-semibold tracking-tight">Dueora orchestration layer</p>
            </div>
            <p className="text-sm text-ivory/60">Reads from and writes back to your systems of record</p>
          </div>
        </div>
        <div aria-hidden className="grid grid-cols-4 px-6 sm:grid-cols-8 sm:px-8">
          {targets.map((t, i) => (
            <svg key={t.name} viewBox="0 0 2 32" className={`mx-auto h-8 w-0.5 overflow-visible ${i > 3 ? "hidden sm:block" : ""}`}>
              <line x1="1" y1="0" x2="1" y2="32" stroke="#27704B" strokeWidth="1.5" className="flow-dash" />
            </svg>
          ))}
        </div>
        <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
          {targets.map((t) => (
            <li key={t.name} className="flex min-h-[92px] flex-col justify-between rounded-md border border-ink/15 bg-white/50 p-3">
              <span className="label-mono !text-[9.5px] text-muted">{t.kind}</span>
              <span className="text-[14px] font-medium leading-tight">{t.name}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4">
          <StatusTag status="planned">
            Planned integrations · no connectors are implemented or verified yet
          </StatusTag>
        </div>
      </div>

      <div className="mt-16">
        <H className="text-2xl font-semibold tracking-tight">Follow one event, end to end</H>
        <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted">
          It starts in your system and ends in your system. Switch between a live API connection and a
          scheduled file exchange to see how the same loop runs either way.
        </p>
        <div className="mt-6">
          <IntegrationVisualizer />
        </div>
      </div>

      <div className="mt-20 border-t border-ink/15 pt-14">
        <div className="grid gap-8 lg:grid-cols-12">
          <H className="display t-sub lg:col-span-7">Start with a pilot. Expand only if it earns it.</H>
          <p className="self-end text-lg leading-relaxed text-muted lg:col-span-5">
            A controlled way to evaluate net recovery, operating cost, customer outcomes and compliance
            before committing more of the portfolio.
          </p>
        </div>
        <ol className="mt-12 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-7">
          {onboarding.map((step, i) => (
            <li key={step} className="relative border-t-2 border-forest pt-4">
              <span aria-hidden className="absolute -top-[7px] left-0 h-3 w-3 rounded-full bg-mint ring-2 ring-forest" />
              <span className="label-mono text-mint-deep">Step {i + 1}</span>
              <span className="mt-2 block font-display text-xl font-bold leading-tight tracking-tight">{step}</span>
            </li>
          ))}
        </ol>
        <p className="mt-8 text-sm text-muted">A proposed approach, not a guaranteed implementation timeline.</p>
      </div>

      <p className="mt-12 max-w-3xl text-xs leading-relaxed text-muted">
        QuickBooks, Xero, NetSuite and Salesforce are trademarks of their respective owners. Their mention
        indicates systems we intend to support and does not imply any partnership, certification or
        endorsement.
      </p>
    </Section>
  );
}
