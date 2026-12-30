import type { Metadata } from "next";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  title: "Become a design partner",
  description: "Tell us about your portfolio, your collection operation or your receivables.",
  alternates: { canonical: "./contact" },
};

export default function Page() {
  return <FinalCta as="h1" />;
}
