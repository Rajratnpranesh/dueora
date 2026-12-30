import type { Metadata } from "next";
import { LegalDraft } from "@/components/site/LegalDraft";

export const metadata: Metadata = {
  title: "Privacy policy (draft)",
  description: "Draft privacy policy placeholder. Requires legal review before publication.",
  alternates: { canonical: "./privacy" },
  robots: { index: false },
};

const sections = [
  ["Information this website collects", "To be completed by counsel. Intended scope: the details a visitor submits through the partnership inquiry form (name, work email, company, job title, business type, challenge, optional portfolio size and message)."],
  ["Information this website does not collect", "This website is not designed to collect consumer financial information, bank details, identification documents or account numbers."],
  ["How information is used", "To be completed by counsel. Intended purpose: responding to partnership inquiries."],
  ["Sharing and service providers", "To be completed by counsel once hosting, analytics and delivery providers are selected."],
  ["Retention", "To be completed by counsel."],
  ["Your choices and rights", "To be completed by counsel, including jurisdiction-specific rights and how to exercise them."],
  ["Contact", "A verified contact method will be added before publication."],
] as const;

export default function Page() {
  return (
    <LegalDraft
      title="Privacy policy"
      intro="This outline shows the structure a future privacy policy is expected to follow. It is not a statement of current practice."
      sections={sections}
    />
  );
}
