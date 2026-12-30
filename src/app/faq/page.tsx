import type { Metadata } from "next";
import { PageHero } from "@/components/site/PageHero";
import { Container } from "@/components/ui/primitives";
import { CtaBand } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Straight answers about what Dueora is, what exists today and what is planned.",
  alternates: { canonical: "./faq" },
};

const faqs = [
  ["What is Dueora?", "Dueora is building AI-native financial recovery infrastructure: an orchestration layer that connects existing financial systems, customer communication, payment workflows and human support. The aim is to help businesses get paid while helping people find sustainable ways to repay."],
  ["Is the product available today?", "Not generally. Dueora is early-stage and preparing for pilot deployments with design partners. The dashboards, conversations and journeys on this site are illustrative previews that use synthetic data."],
  ["Is Dueora a collection agency or a lender?", "No. Dueora is not currently a licensed lender or a licensed or authorized collection agency. Any performance-based servicing would only be offered where the required authorization and licensing are in place."],
  ["Do we have to replace our existing systems?", "No. The platform is designed to connect to your current loan, servicing, accounting, CRM and payment systems through APIs, webhooks or batch files. Your system remains the authoritative record of balances and accounts."],
  ["Which integrations exist today?", "None are implemented and verified yet. The systems named on the integrations page are targets we intend to support, prioritized with design partners."],
  ["How does the AI make decisions?", "AI helps understand customers and proposes next steps. A deterministic policy engine decides whether each step is permitted, and sensitive situations such as disputes, hardship or bankruptcy indicators are routed to a person."],
  ["Which regulations does Dueora comply with?", "We don't make blanket compliance claims. Areas such as the FDCPA, Regulation F, the TCPA and state requirements are treated as considerations for each implementation and reviewed with the client's legal and compliance teams. We do not currently claim SOC 2 or PCI certification."],
  ["Are the numbers on this site real?", "No. Figures in product previews are synthetic, and the calculator shows assumptions-based illustrations from inputs you control. Dueora has no verified performance results to publish yet."],
  ["What would a pilot look like?", "We propose roughly ninety days in three phases: integrate and launch, measure against a control group, then decide whether to expand. Actual timing depends on scope and review cycles."],
  ["How is pricing structured?", "It depends on the engagement: platform and usage-based fees for technology, negotiated commissions for authorized performance-based servicing, or a custom scope for enterprise partnerships. Terms are agreed with each partner."],
  ["I owe money. Can I pay or look up my account here?", "No. Dueora does not service accounts yet, and this site does not take payments or look up accounts. Please contact the creditor or agency named on your statement or letter."],
  ["How do I get involved?", "If you run a lending portfolio, a collection operation or a business with receivables, use the design partner form and tell us what you're trying to solve."],
] as const;

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
  return (
    <>
      <PageHero
        kicker="Frequently asked questions"
        title="Straight answers."
        lead="What Dueora is, what exists today and what is still ahead of us."
      />
      <Container className="pb-24">
        <div className="max-w-3xl border-t border-ink/15">
          {faqs.map(([q, a]) => (
            <details key={q} className="group border-b border-ink/15 py-5">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 rounded text-xl font-medium tracking-tight [&::-webkit-details-marker]:hidden">
                {q}
                <span aria-hidden className="font-mono text-mint-deep transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-muted">{a}</p>
            </details>
          ))}
        </div>
      </Container>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CtaBand />
    </>
  );
}
