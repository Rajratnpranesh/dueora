import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/site/PageHero";
import { ButtonLink, Section, SectionHeading, StatusTag, type Status } from "@/components/ui/primitives";
import { IntegrationExplorer } from "@/components/experiences/IntegrationExplorer";
import { Journey } from "@/components/sections/Journey";
import { ScrollStory } from "@/components/experiences/ScrollStory";
import { CtaBand } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  title: "Platform overview",
  description:
    "How Dueora connects existing financial systems, AI-driven engagement, deterministic policy controls and human review into one orchestration layer.",
  alternates: { canonical: "./platform" },
};

const products: { name: string; status: Status; body: string; href: string }[] = [
  {
    name: "Dueora Recover",
    status: "pilot",
    body: "Servicing orchestration for lenders, debt buyers and collection agencies. The first product, and the focus of initial pilots.",
    href: "/solutions/financial-institutions",
  },
  {
    name: "Dueora Business",
    status: "planned",
    body: "Receivables and payables for small businesses, connected to the accounting system they already use.",
    href: "/solutions/small-businesses",
  },
  {
    name: "Dueora Wallet",
    status: "planned",
    body: "A consumer view of obligations, repayment options and ways to ask for help.",
    href: "/solutions/individuals",
  },
  {
    name: "Dueora Connect",
    status: "future",
    body: "An opt-in network of independent employment, legal and financial wellness resources.",
    href: "/solutions/individuals#connect",
  },
];

export default function PlatformPage() {
  return (
    <>
      <PageHero
        kicker="Platform overview"
        title="One platform. Every path to repayment."
        lead="Dueora is an orchestration layer. It connects to the systems you already run, decides the next appropriate step inside policies you approve, engages customers across channels and writes every outcome back."
      >
        <ButtonLink href="/contact">Become a design partner</ButtonLink>
        <ButtonLink href="#architecture" variant="secondary">
          Explore the modules
        </ButtonLink>
      </PageHero>

      <Section tone="dim" labelledBy="products-title">
        <SectionHeading
          id="products-title"
          title="Four products, built in sequence."
          lead="We are concentrating on Recover first. The others share the same engine and follow as it proves itself."
        />
        <ul className="mt-12 grid gap-px overflow-hidden rounded-lg border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <li key={p.name} className="flex flex-col bg-ivory-dim p-7">
              <StatusTag status={p.status}>
                {p.status === "pilot" ? "Initial pilot scope" : p.status === "planned" ? "Planned" : "Future"}
              </StatusTag>
              <h3 className="mt-5 text-2xl font-semibold tracking-tight">{p.name}</h3>
              <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted">{p.body}</p>
              <Link href={p.href} className="mt-6 text-sm font-medium text-forest underline-offset-4 hover:underline">
                Learn more →
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <ScrollStory />
      <IntegrationExplorer />
      <Journey id="journeys" />
      <CtaBand />
    </>
  );
}

