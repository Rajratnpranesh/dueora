"use client";

import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ButtonLink, Container } from "@/components/ui/primitives";
import { SignatureRibbon } from "@/components/brand/SignatureRibbon";
import { FinancialEvent } from "@/components/brand/FinancialEvent";
import { heroRibbon } from "@/lib/ribbon";

/** Synthetic values. One invoice, followed to its resolution. */
const events = [
  { t: 0.17, label: "Invoice issued", value: "$2,400.00", wide: [-96, -104], small: [-30, 30] },
  { t: 0.4, label: "Payment arrangement created", value: "3 × $800.00", wide: [-262, 56], small: [-56, 22] },
  { t: 0.6, label: "Payment scheduled", value: "$800.00 · Mar 15", wide: [-236, 34], small: [-150, -62] },
  { t: 0.8, label: "Payment received", value: "$800.00", wide: [-222, 16], small: [-20, -82] },
] as const;

const ENTER = 2.0;
const CYCLE = 11;
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

export function Hero() {
  const marker = useRef<number | null>(null);
  const [reached, setReached] = useState(0);
  const [small, setSmall] = useState(false);

  // After the ribbon has arrived, a marker carries the invoice from event to event.
  const onFrame = (reveal: number, seconds: number) => {
    if (reveal < 1) return;
    const c = (seconds - ENTER) % CYCLE;
    let count = 1;
    let m: number | null = null;
    for (let k = 0; k < events.length - 1; k++) {
      const from = 0.8 + k * 2.3;
      const to = from + 1.6;
      if (c >= to) count = k + 2;
      else if (c >= from) m = events[k].t + (events[k + 1].t - events[k].t) * ease((c - from) / 1.6);
    }
    marker.current = m;
    setReached((r) => (r === count ? r : count));
  };

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <SignatureRibbon
        shape={heroRibbon}
        enter={ENTER}
        marker={marker}
        onFrame={onFrame}
        frame={(w, h) => {
          const s = window.innerWidth < 1024;
          if (s !== small) queueMicrotask(() => setSmall(s));
          if (!s) return { x: 0.49, y: 0.5, scale: 0.86 };
          // Small screens: keep the ribbon's entry point off the right edge at any width.
          const unit = (h / 2) * 0.84;
          return { x: (w - 1.5 * unit) / w, y: 0.52, scale: 0.84 };
        }}
        anchors={events.map((e, i) => ({
          t: e.t,
          dx: (small ? e.small : e.wide)[0],
          dy: (small ? e.small : e.wide)[1],
          node: (
            <FinancialEvent
              label={e.label}
              value={e.value}
              state={i === events.length - 1 && reached === events.length ? "done" : i === reached - 1 ? "active" : "idle"}
              className={i === 2 ? "origin-top-left max-lg:hidden" : "origin-top-left max-lg:scale-[0.82]"}
            />
          ),
        }))}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[112vw] max-h-[560px] lg:inset-y-0 lg:left-auto lg:right-[-7vw] lg:h-auto lg:max-h-none lg:w-[68vw]"
      />

      <Container className="relative z-10 flex min-h-[calc(100svh-68px)] flex-col pb-[min(118vw,590px)] pt-12 lg:min-h-[min(900px,calc(100vh-68px))] lg:justify-center lg:pb-24 lg:pt-16">
        <h1 id="hero-title" className="display t-hero text-ink">
          Good for
          <br />
          business.
          <br />
          Better for people.
        </h1>
        <p className="mt-8 max-w-[30rem] text-xl leading-snug text-muted lg:text-[1.4rem]">
          AI-powered collections and payments, designed around the people behind every balance.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
          <ButtonLink href="/platform">
            Explore Dueora <ArrowUpRight aria-hidden className="h-4 w-4" />
          </ButtonLink>
          <ButtonLink href="/platform#how-it-works" variant="ghost">
            See how it works
          </ButtonLink>
        </div>
        <p className="mt-10 max-w-sm text-sm leading-relaxed text-muted">
          Early-stage, and preparing for pilots with design partners. Figures on the ribbon are
          illustrative.
        </p>
      </Container>

      {/* Without JavaScript, the ribbon is a still image of the same artwork. */}
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/brand/ribbon-hero.png`} alt="" width={979} height={832} className="pointer-events-none absolute bottom-0 right-[-7vw] hidden h-full w-[68vw] object-contain lg:block" />
      </noscript>

      <ul className="sr-only">
        {events.map((e) => (
          <li key={e.label}>
            Illustrative event: {e.label}, {e.value}
          </li>
        ))}
      </ul>
    </section>
  );
}
