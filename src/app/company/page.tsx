import type { Metadata } from "next";
import { Section, SectionHeading } from "@/components/ui/primitives";
import { About } from "@/components/sections/About";
import { CtaBand } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  title: "Company",
  description:
    "Dueora is an early-stage company building AI-native financial recovery infrastructure, preparing for design partnerships and pilot deployments.",
  alternates: { canonical: "./company" },
};

const beliefs = [
  ["Recovery and dignity are not opposites", "People who are treated well, and offered a plan they can keep, pay more reliably than people who are pressured."],
  ["Infrastructure beats replacement", "The industry runs on systems that work. The opportunity is to connect them, not to ask anyone to start over."],
  ["Honesty is a feature", "We would rather show a labeled preview than an invented metric. Pilots should be measured against a real control group."],
] as const;

const stage = [
  ["Today", "Product design, working previews, and conversations with prospective design partners."],
  ["Next", "Pilot deployments of Dueora Recover with a small number of partners."],
  ["Later", "Business, Wallet and Connect — each dependent on pilot results, licensing and partnerships."],
] as const;

export default function Page() {
  return (
    <>
      <About full />
      <Section tone="dim" labelledBy="beliefs-title">
        <SectionHeading id="beliefs-title" title="What we believe." />
        <ul className="mt-12 grid gap-px overflow-hidden rounded-lg border border-ink/10 bg-ink/10 lg:grid-cols-3">
          {beliefs.map(([name, body]) => (
            <li key={name} className="bg-ivory-dim p-7 sm:p-8">
              <h3 className="text-2xl font-semibold tracking-tight">{name}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{body}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section labelledBy="stage-title">
        <SectionHeading
          id="stage-title"
          title="Where we are."
          lead="No customers, funding announcements, certifications or partnerships are claimed on this site, because none are ready to be claimed."
        />
        <dl className="mt-10 max-w-3xl divide-y divide-ink/10 border-y border-ink/10">
          {stage.map(([when, what]) => (
            <div key={when} className="grid gap-1 py-5 sm:grid-cols-[8rem_1fr]">
              <dt className="label-mono pt-1 text-mint-deep">{when}</dt>
              <dd className="text-lg leading-relaxed">{what}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <CtaBand />
    </>
  );
}
