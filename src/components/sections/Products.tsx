"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { Container, StatusTag, type Status } from "@/components/ui/primitives";
import { FinancialEvent } from "@/components/brand/FinancialEvent";

// Each preview loads its own chunk after the page is interactive, so the charting
// library never competes with first paint. The placeholder holds the space.
const Placeholder = ({ h }: { h: string }) => (
  <div className={`rounded-lg border border-ink/10 bg-ink/[0.03] ${h}`} role="status" aria-label="Loading product preview" />
);
const PortfolioDemo = dynamic(() => import("@/components/experiences/PortfolioDemo").then((m) => m.PortfolioDemo), { ssr: false, loading: () => <Placeholder h="h-[640px]" /> });
const BusinessFinanceDemo = dynamic(() => import("@/components/experiences/BusinessFinanceDemo").then((m) => m.BusinessFinanceDemo), { ssr: false, loading: () => <Placeholder h="h-[760px]" /> });
const ConsumerWalletDemo = dynamic(() => import("@/components/experiences/ConsumerWalletDemo").then((m) => m.ConsumerWalletDemo), { loading: () => <Placeholder h="h-[600px]" /> });

type H = "h1" | "h2";

function Intro({ product, status, title, as: As = "h2", id, children }: { product: string; status: Status; title: ReactNode; as?: H; id: string; children?: ReactNode }) {
  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-2">
        <p className="font-display text-lg font-bold tracking-tight text-mint-deep">{product}</p>
        <StatusTag status={status} />
      </div>
      <As id={id} className="display t-section">
        {title}
      </As>
      {children}
    </div>
  );
}

function Facts({ items }: { items: readonly (readonly [string, string])[] }) {
  return (
    <dl className="divide-y divide-ink/15 border-y border-ink/15">
      {items.map(([name, body]) => (
        <div key={name} className="py-4">
          <dt className="font-display text-[1.35rem] font-bold leading-tight tracking-tight">{name}</dt>
          <dd className="mt-1 text-[15px] leading-relaxed text-muted">{body}</dd>
        </div>
      ))}
    </dl>
  );
}

function More({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="group mt-7 inline-flex items-center gap-1 text-[15px] font-semibold text-forest">
      <span className="border-b-[1.5px] border-forest/30 pb-0.5 transition-colors duration-200 group-hover:border-forest">{children}</span>
      <ArrowUpRight aria-hidden className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </Link>
  );
}

/* ---------------------------------------------------------------- Lenders */

const lenderFacts = [
  ["Every channel, one record", "AI voice, SMS, email, chat and customer portals share the same account history."],
  ["Arrangements inside your terms", "Repayment options come only from the ranges you have approved, and payments are reconciled back to your system."],
  ["People where it matters", "Disputes, hardship and anything uncertain stop the automation and go to a reviewer."],
] as const;

export function LendersSection({ as, link = true }: { as?: H; link?: boolean }) {
  return (
    <section id="lenders" aria-labelledby="lenders-title" className="relative py-24 sm:py-32">
      <Container>
        <Intro id="lenders-title" as={as} product="Dueora Recover" status="pilot" title={<>Better servicing. <br className="hidden sm:block" />Stronger recoveries.</>} />
        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <p className="text-lg leading-relaxed text-muted">
              For consumer lenders, specialty finance companies and debt buyers: one place to see the
              portfolio, work every account through an approved workflow, and know exactly what happened.
            </p>
            <div className="mt-8">
              <Facts items={lenderFacts} />
            </div>
            {link && <More href="/solutions/financial-institutions">For lenders and debt buyers</More>}
          </div>
          <div className="lg:col-span-8 lg:-mr-8 xl:-mr-16">
            <PortfolioDemo />
          </div>
        </div>
      </Container>
    </section>
  );
}

/* --------------------------------------------------------- Small business */

const businessFacts = [
  ["Money coming in", "Open invoices, authorized reminders, payment scheduling, disputes and reconciliation."],
  ["Money going out", "Upcoming bills, a payment calendar, supplier obligations and confirmations, planned around your cash."],
  ["When it gets complicated", "Organize the paperwork for a commercial recovery and hand it to an independent professional."],
] as const;

/** The ribbon motif, reduced to a line: one invoice from issue to resolution. */
function InvoicePath() {
  const steps = [
    ["Invoice issued", "$6,850.00", "idle"],
    ["Reminder sent", "Day 31", "idle"],
    ["Payment scheduled", "Mar 15", "active"],
    ["Payment received", "$6,850.00", "done"],
  ] as const;
  return (
    <div className="relative mt-14">
      <svg aria-hidden viewBox="0 0 1200 120" preserveAspectRatio="none" className="absolute inset-x-0 top-1/2 hidden h-28 w-full -translate-y-1/2 lg:block">
        <path d="M0,70 C200,10 330,110 520,60 S860,10 1200,56" fill="none" stroke="#102B29" strokeWidth="13" strokeLinecap="round" opacity="0.92" />
        <path d="M0,62 C200,2 330,102 520,52 S860,2 1200,48" fill="none" stroke="#B5E8C8" strokeWidth="13" strokeLinecap="round" />
      </svg>
      <ol className="relative grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-8">
        {steps.map(([label, value, state]) => (
          <li key={label} className="flex lg:justify-center">
            <FinancialEvent label={label} value={value} state={state} className="w-full !whitespace-normal lg:w-auto lg:!whitespace-nowrap" />
          </li>
        ))}
      </ol>
    </div>
  );
}

export function BusinessSection({ as, link = true }: { as?: H; link?: boolean }) {
  return (
    <section id="businesses" aria-labelledby="business-title" className="relative overflow-hidden bg-ivory-dim py-24 sm:py-32">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Intro id="business-title" as={as} product="Dueora Business" status="planned" title={<>Get paid, without getting in the way.</>} />
          </div>
          <p className="self-end text-lg leading-relaxed text-muted lg:col-span-4">
            Chasing invoices is nobody&apos;s job and everybody&apos;s problem. Dueora Business follows up
            politely, keeps your bills in view, and shows where your cash is headed.
          </p>
        </div>
        <InvoicePath />
        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8 lg:-ml-8 xl:-ml-16">
            <BusinessFinanceDemo />
          </div>
          <div className="lg:col-span-4">
            <Facts items={businessFacts} />
            <p className="mt-6 text-sm leading-relaxed text-muted">
              Dueora does not file lawsuits, give legal advice or act as legal representation.
            </p>
            {link && <More href="/solutions/small-businesses">For small businesses</More>}
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------ Individuals */

const peopleFacts = [
  ["See where you stand", "Obligations, upcoming payments and payment history, in plain language."],
  ["Choose a pace you can keep", "Explore the repayment options available for your account, and see what each one means."],
  ["Ask for help", "Request assistance, set how you want to be contacted, and reach a person whenever you need one."],
] as const;

export function IndividualsSection({ as, link = true }: { as?: H; link?: boolean }) {
  return (
    <section id="people" aria-labelledby="people-title" className="relative py-24 sm:py-32">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <Intro id="people-title" as={as} product="Dueora Wallet" status="planned" title="A better way forward.">
              <p className="mt-7 max-w-lg text-lg leading-relaxed text-muted">
                Owing money is stressful enough. Wallet is designed to be calm and clear, and never to
                press anyone to pay more than they can reasonably manage.
              </p>
            </Intro>
            <div className="mt-9 max-w-lg">
              <Facts items={peopleFacts} />
            </div>
            <p className="mt-6 max-w-lg text-sm leading-relaxed text-muted">
              A planned product. This site does not process payments, look up accounts or collect bank
              details, identification or account numbers.
            </p>
            {link && <More href="/solutions/individuals">For individuals</More>}
          </div>
          <div className="relative lg:col-span-6">
            <div aria-hidden className="absolute left-1/2 top-1/2 h-[78%] w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-[3rem] bg-mint/55" />
            <div className="relative">
              <ConsumerWalletDemo />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
