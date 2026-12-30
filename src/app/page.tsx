import dynamic from "next/dynamic";
import { Hero } from "@/components/sections/Hero";
import { AudienceNetwork } from "@/components/experiences/AudienceNetwork";
import { BusinessSection, IndividualsSection, LendersSection } from "@/components/sections/Products";
import { AssistanceNetwork } from "@/components/experiences/AssistanceNetwork";
import { Trust } from "@/components/sections/Trust";
import { Integrations } from "@/components/sections/Integrations";
import { FinalCta } from "@/components/sections/FinalCta";

// The heavier interactive experiences sit well below the fold. They are still
// server-rendered, but their JavaScript loads in separate chunks.
const OmnichannelStudio = dynamic(() => import("@/components/experiences/OmnichannelStudio").then((m) => m.OmnichannelStudio));
const IntegrationExplorer = dynamic(() => import("@/components/experiences/IntegrationExplorer").then((m) => m.IntegrationExplorer));
const RecoveryCalculator = dynamic(() => import("@/components/experiences/RecoveryCalculator").then((m) => m.RecoveryCalculator));

export default function HomePage() {
  return (
    <>
      <Hero />
      <AudienceNetwork />
      <LendersSection />
      <BusinessSection />
      <IndividualsSection />
      <OmnichannelStudio />
      <IntegrationExplorer />
      <RecoveryCalculator />
      <AssistanceNetwork />
      <Trust />
      <Integrations />
      <FinalCta />
    </>
  );
}
