import Link from "next/link";
import { DueoraSymbol } from "./DueoraWordmark";
import { Container } from "@/components/ui/primitives";
import { footerGroups, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="on-forest overflow-hidden border-t border-ivory/10 bg-forest-deep text-ivory">
      <Container className="pt-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="display text-[2rem] leading-[1.02] sm:text-[2.6rem]">
              Good for business.
              <br />
              <span className="text-mint">Better for people.</span>
            </p>
            <Link href="/contact" className="mt-7 inline-block border-b border-mint/60 pb-0.5 text-[15px] font-semibold text-mint transition-colors duration-200 hover:border-mint">
              Become a design partner ↗
            </Link>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {footerGroups.map((g) => (
              <div key={g.title}>
                <h2 className="label-mono text-ivory/65" style={{ fontFamily: "var(--font-mono)" }}>
                  {g.title}
                </h2>
                <ul className="mt-4 space-y-2.5 text-[15px]">
                  {g.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="text-ivory/80 transition-colors duration-200 hover:text-mint">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-14 border-t border-ivory/10 pt-8 text-[13px] leading-relaxed text-ivory/60">
          <p className="max-w-4xl">
            {site.stage} Dueora is not currently a licensed lender, a licensed or authorized collection
            agency, or a certified financial services provider, and does not provide legal, financial or
            credit counseling advice. Capabilities described as planned or future are subject to
            development, licensing, partnerships and regulatory review. Figures shown in product
            previews and the calculator are assumptions-based illustrations, not company results.
          </p>
          <p className="mt-5">© {new Date().getFullYear()} Dueora. All rights reserved.</p>
        </div>
      </Container>

      {/* The wordmark, at the scale of the page. */}
      <div aria-hidden className="mt-10 flex select-none items-end justify-center gap-[2.5vw] px-4">
        <DueoraSymbol tone="dark" className="mb-[3.2vw] h-[12vw] w-[12vw] shrink-0" />
        <span className="display text-[23.5vw] lowercase !leading-[0.74] text-ivory" style={{ marginBottom: "-1.2vw" }}>
          dueora
        </span>
      </div>
    </footer>
  );
}
