import type { Metadata } from "next";
import { PageHero } from "@/components/site/PageHero";
import { ButtonLink } from "@/components/ui/primitives";
import { LendersSection } from "@/components/sections/Products";
import { RecoveryCalculator } from "@/components/experiences/RecoveryCalculator";
import { EngagementModels, Pilot } from "@/components/sections/Commercial";
import { CtaBand } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  title: "Lenders & debt buyers",
  description:
    "Dueora Recover: AI-native servicing orchestration for consumer lenders, specialty finance companies and debt buyers, layered on existing systems.",
  alternates: { canonical: "./solutions/financial-institutions" },
};

export default function Page() {
  return (
    <>
      <PageHero
        kicker="For lenders and debt buyers"
        title="Service more of your portfolio, with more care."
        lead="Dueora Recover coordinates outreach, repayment options, disputes and reconciliation across your portfolio — inside the policies you set, and on top of the servicing systems you already use."
      >
        <ButtonLink href="/contact">Discuss your portfolio</ButtonLink>
        <ButtonLink href="#calculator" variant="secondary">
          Model the economics
        </ButtonLink>
      </PageHero>
      <LendersSection link={false} />
      <RecoveryCalculator />
      <Pilot />
      <EngagementModels />
      <CtaBand />
    </>
  );
}
