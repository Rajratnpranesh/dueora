import type { Metadata } from "next";
import { LegalDraft } from "@/components/site/LegalDraft";

export const metadata: Metadata = {
  title: "Terms of service (draft)",
  description: "Draft terms of service placeholder. Requires legal review before publication.",
  alternates: { canonical: "./terms" },
  robots: { index: false },
};

const sections = [
  ["About this website", "This website describes a product vision. Previews are illustrative and use synthetic data. Nothing here is an offer to provide lending, collection, legal or financial advisory services."],
  ["No reliance on illustrations", "To be completed by counsel. Calculator outputs and demonstration figures are assumptions-based illustrations, not forecasts or guarantees."],
  ["Acceptable use", "To be completed by counsel."],
  ["Intellectual property", "To be completed by counsel. Third-party names are trademarks of their respective owners."],
  ["Disclaimers and limitation of liability", "To be completed by counsel."],
  ["Governing law", "To be completed by counsel."],
  ["Changes to these terms", "To be completed by counsel."],
] as const;

export default function Page() {
  return (
    <LegalDraft
      title="Terms of service"
      intro="This outline shows the structure future terms of service are expected to follow. It has no legal effect."
      sections={sections}
    />
  );
}
