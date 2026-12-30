import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ButtonLink, Container } from "@/components/ui/primitives";
import { PartnershipForm } from "./PartnershipForm";
import { ClosingRibbon } from "@/components/brand/ClosingRibbon";

/** Compact closing band used on inner pages. */
export function CtaBand() {
  return (
    <section className="on-forest bg-forest py-20 text-ivory sm:py-24" aria-labelledby="cta-band-title">
      <Container className="grid items-end gap-8 lg:grid-cols-[1.5fr_auto]">
        <div>
          <h2 id="cta-band-title" className="display t-section">
            Let&apos;s move money forward.
          </h2>
          <p className="mt-5 max-w-2xl text-lg text-ivory/70">
            We&apos;re working with a small number of design partners. Tell us about your portfolio or your
            receivables and we&apos;ll take it from there.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/contact" dark>
            Become a design partner <ArrowRight aria-hidden className="h-4 w-4" />
          </ButtonLink>
          <ButtonLink href="/platform" variant="secondary" dark>
            Explore the platform
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}

/** Full closing section with the inquiry form. */
export function FinalCta({ as: As = "h2" }: { as?: "h1" | "h2" }) {
  return (
    <section id="contact" className="on-forest relative overflow-hidden bg-forest pb-20 text-ivory sm:pb-28" aria-labelledby="final-title">
      <div className="grid-paper absolute inset-0" aria-hidden />
      <ClosingRibbon />
      <Container className="relative mt-10 grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <As id="final-title" className="display t-section">
            Let&apos;s move money forward.
          </As>
          <p className="mt-7 max-w-lg text-lg leading-relaxed text-ivory/70">
            Explore a more intelligent, connected and human approach to financial recovery.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="#inquiry" dark>
              Become a design partner <ArrowUpRight aria-hidden className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="#inquiry" variant="ghost" dark>
              Talk to our team
            </ButtonLink>
          </div>
          <p className="mt-10 max-w-md border-l-2 border-gold pl-4 text-sm leading-relaxed text-ivory/60">
            Looking for help with a payment or an account? Dueora does not service accounts yet. Please
            contact the creditor or agency named on your statement.
          </p>
        </div>
        <div id="inquiry" className="scroll-mt-28 self-start">
          <PartnershipForm />
        </div>
      </Container>
    </section>
  );
}
