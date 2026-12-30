import type { Metadata } from "next";
import { PageHero } from "@/components/site/PageHero";
import { Section, SectionHeading } from "@/components/ui/primitives";
import { IndividualsSection } from "@/components/sections/Products";
import { AssistanceNetwork } from "@/components/experiences/AssistanceNetwork";

export const metadata: Metadata = {
  title: "For individuals",
  description:
    "A preview of Dueora Wallet, a planned consumer experience for understanding obligations, exploring repayment options and asking for help.",
  alternates: { canonical: "./solutions/individuals" },
};

const principles = [
  ["Clear", "What you owe, to whom, and what has already been paid — in plain language."],
  ["Private", "Your information is yours. Sharing it with any support service would always be your choice."],
  ["No pressure", "You should never be pushed to pay more than you can reasonably manage."],
  ["A person when you want one", "You can always ask to speak with a human."],
] as const;

export default function Page() {
  return (
    <>
      <PageHero
        kicker="For individuals · product preview"
        title="Owing money shouldn't feel like this."
        lead="Owing money is stressful enough without confusing statements and repeated phone calls. We're designing a calmer way to see where you stand, choose a plan that fits and ask for help when things change."
      />

      <Section tone="dim" className="!py-12" labelledBy="consumer-notice">
        <div className="grid gap-6 rounded-lg border border-gold bg-ivory p-6 sm:p-8 lg:grid-cols-[1fr_1.4fr]">
          <h2 id="consumer-notice" className="text-2xl font-semibold tracking-tight">
            Please read: this is a preview, not a payment site.
          </h2>
          <div className="space-y-3 text-[15px] leading-relaxed text-ink/80">
            <p>
              Dueora does not currently service accounts. You cannot make a payment, look up an account
              or submit a dispute here, and we will not ask you for bank details, identification or
              account numbers.
            </p>
            <p>
              If you have been contacted about a debt, please respond to the creditor or agency named in
              that communication. If someone contacts you claiming to collect on behalf of Dueora, it is
              not us.
            </p>
          </div>
        </div>
      </Section>

      <IndividualsSection link={false} />

      <Section tone="forest" labelledBy="principles-title">
        <SectionHeading id="principles-title" dark title="What we're holding ourselves to." />
        <dl className="mt-12 grid gap-x-12 gap-y-8 border-t border-ivory/15 pt-10 sm:grid-cols-2">
          {principles.map(([name, body]) => (
            <div key={name}>
              <dt className="text-2xl font-semibold tracking-tight">{name}</dt>
              <dd className="mt-2 max-w-md text-[15px] leading-relaxed text-ivory/70">{body}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <AssistanceNetwork />
    </>
  );
}
