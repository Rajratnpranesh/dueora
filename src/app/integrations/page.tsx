import type { Metadata } from "next";
import { Bullets, Section, SectionHeading } from "@/components/ui/primitives";
import { Integrations } from "@/components/sections/Integrations";
import { CtaBand } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  title: "Integrations",
  description:
    "Dueora is designed to sit on top of existing loan, accounting, CRM and payment systems through APIs, webhooks and batch workflows.",
  alternates: { canonical: "./integrations" },
};

const gateway = [
  "REST APIs",
  "Webhooks",
  "CSV uploads",
  "Secure batch processing",
  "SFTP",
  "Legacy connectors",
  "Data validation",
  "Event normalization",
  "Account synchronization",
] as const;

const asks = [
  "A named technical contact and a sample, de-identified export",
  "The fields that define an account, a balance and a payment in your system",
  "How consent, opt-outs and contact preferences are stored today",
  "Where outcomes should be written back, and in what format",
] as const;

export default function Page() {
  return (
    <>
      <Integrations full />
      <Section tone="dim" labelledBy="gateway-title">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              id="gateway-title"
              title="A gateway built for the systems that actually exist."
              lead="Plenty of servicing platforms predate modern APIs. The integration gateway is designed to meet them where they are."
            />
            <Bullets items={gateway} columns={2} className="mt-8" />
          </div>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">What we&apos;d ask of your team</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">
              For a pilot, integration starts small. Typically:
            </p>
            <Bullets items={asks} className="mt-5" />
            <p className="mt-8 border-l-2 border-gold pl-4 text-sm leading-relaxed text-muted">
              Your system remains the authoritative source of balances and account records. Dueora does
              not become a second ledger.
            </p>
          </div>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
