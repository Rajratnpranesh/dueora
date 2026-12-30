import type { Metadata } from "next";
import { PageHero } from "@/components/site/PageHero";
import { ButtonLink, Section, SectionHeading } from "@/components/ui/primitives";
import { BusinessSection } from "@/components/sections/Products";
import { Integrations } from "@/components/sections/Integrations";
import { CtaBand } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  title: "Small businesses",
  description:
    "Dueora Business (planned): a unified view of accounts receivable and accounts payable for small businesses, connected to existing accounting systems.",
  alternates: { canonical: "./solutions/small-businesses" },
};

const steps = [
  ["Connect", "Link your accounting system or upload your open invoices and bills."],
  ["See", "One view of who owes you, what you owe, and what the next six weeks look like."],
  ["Follow up", "Polite, authorized reminders go out on a schedule you approve. Replies and disputes come back to you."],
  ["Reconcile", "Payments are matched to invoices and written back to your books."],
] as const;

export default function Page() {
  return (
    <>
      <PageHero
        kicker="For small businesses · planned product"
        title="Money coming in. Money going out. One clear view."
        lead="Chasing invoices is nobody's job and everybody's problem. Dueora Business is being designed to follow up for you, keep your payables in view and show you where your cash is headed."
      >
        <ButtonLink href="/contact">Register your interest</ButtonLink>
        <ButtonLink href="/platform" variant="secondary">
          Explore the platform
        </ButtonLink>
      </PageHero>

      <BusinessSection link={false} />

      <Section labelledBy="smb-how-title">
        <SectionHeading id="smb-how-title" title="How it's intended to work." />
        <ol className="mt-12 grid gap-px overflow-hidden rounded-lg border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([name, body]) => (
            <li key={name} className="bg-ivory p-7">
              <h3 className="text-2xl font-semibold tracking-tight">{name}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Integrations />
      <CtaBand />
    </>
  );
}
