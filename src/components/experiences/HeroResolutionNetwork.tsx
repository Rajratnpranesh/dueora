"use client";

import { motion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import clsx from "clsx";
import { usePlayback } from "@/lib/usePlayback";
import { ease } from "@/lib/motion";

const sources = [
  { label: "Loan accounts", sub: "Lending platform" },
  { label: "Unpaid invoices", sub: "Accounting system" },
  { label: "Outstanding bills", sub: "Servicing system" },
] as const;

const outcomes = [
  "Payment completed",
  "Repayment arrangement",
  "Dispute review",
  "Hardship assistance",
  "Human escalation",
] as const;

const checks = ["Account eligibility", "Communication rules", "Resolution options"] as const;

type Event = { source: number; balance: string; status: string; outcome: number; why: string };

/** Fictional events. Each one resolves differently, and not always in a payment. */
const events: Event[] = [
  { source: 0, balance: "$1,240", status: "62 days past due", outcome: 0, why: "Customer chose to pay in full." },
  { source: 1, balance: "$8,600", status: "Invoice overdue", outcome: 1, why: "An approved installment plan fits the customer's cash flow." },
  { source: 2, balance: "$310", status: "Amount questioned", outcome: 2, why: "The balance is disputed, so outreach stops for review." },
  { source: 0, balance: "$2,975", status: "Job loss reported", outcome: 3, why: "Hardship indicated: collection pauses and help is offered." },
  { source: 1, balance: "$14,200", status: "Unclear response", outcome: 4, why: "The situation is ambiguous, so a person decides." },
];

const STEP_MS = 4800;

type Box = { x: number; y: number; w: number; h: number };
type Geo = {
  w: number;
  h: number;
  sources: Box[];
  outcomes: Box[];
  engine: { cx: number; cy: number; r: number };
  inPaths: string[];
  outPaths: string[];
  checks: { x: number; y: number; anchor: "middle" | "start" }[];
  checkSize: number;
  pad: number;
  labelSize: number;
};

const wide: Geo = (() => {
  const ys = [90, 200, 310];
  const oy = [44, 116, 188, 260, 332];
  const engine = { cx: 300, cy: 188, r: 56 };
  return {
    w: 600,
    h: 376,
    engine,
    sources: ys.map((y) => ({ x: 12, y: y - 25, w: 132, h: 50 })),
    outcomes: oy.map((y) => ({ x: 430, y: y - 19, w: 164, h: 38 })),
    inPaths: ys.map((y) => `M144,${y} C204,${y} 190,188 244,188`),
    outPaths: oy.map((y) => `M356,188 C400,188 388,${y} 430,${y}`),
    checks: [0, 1, 2].map((i) => ({ x: 300, y: 276 + i * 19, anchor: "middle" as const })),
    checkSize: 11.5,
    pad: 11,
    labelSize: 12,
  };
})();

const tall: Geo = (() => {
  const xs = [58, 170, 282];
  const oy = [322, 372, 422, 472, 522];
  const engine = { cx: 120, cy: 176, r: 50 };
  return {
    w: 340,
    h: 552,
    engine,
    sources: xs.map((x) => ({ x: x - 53, y: 8, w: 106, h: 54 })),
    outcomes: oy.map((y) => ({ x: 52, y: y - 19, w: 280, h: 38 })),
    inPaths: xs.map((x) => `M${x},62 C${x},104 120,86 120,126`),
    outPaths: oy.map((y) => `M120,226 C120,262 26,250 26,290 L26,${y - 10} Q26,${y} 36,${y} L52,${y}`),
    checks: [0, 1, 2].map((i) => ({ x: 190, y: 160 + i * 20, anchor: "start" as const })),
    checkSize: 12,
    pad: 7,
    labelSize: 11,
  };
})();

function Network({ geo, tick, animate }: { geo: Geo; tick: number; animate: boolean }) {
  const e = events[tick % events.length];
  const t = (delay: number, d = 0.35) => (animate ? { delay, duration: d, ease: ease.out } : { duration: 0 });
  const { engine } = geo;

  return (
    <svg viewBox={`0 0 ${geo.w} ${geo.h}`} className="block h-auto w-full" aria-hidden focusable="false">
      <defs>
        <radialGradient id={`glow-${geo.w}`}>
          <stop offset="0%" stopColor="#B5E8C8" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#B5E8C8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={engine.cx} cy={engine.cy} r={engine.r * 2.4} fill={`url(#glow-${geo.w})`} />

      {/* Pathways */}
      {geo.inPaths.map((d, i) => (
        <path key={`in${i}`} d={d} fill="none" stroke="#F6F5EE" strokeOpacity={e.source === i ? 0.7 : 0.3} strokeWidth="1.25" className={animate ? "flow-dash" : undefined} strokeDasharray={animate ? undefined : "2 6"} style={{ transition: "stroke-opacity 400ms" }} />
      ))}
      {geo.outPaths.map((d, i) => (
        <motion.path key={`out${i}-${tick}`} d={d} fill="none" stroke={e.outcome === i ? "#B5E8C8" : "#F6F5EE"} strokeWidth="1.25" className={animate ? "flow-dash" : undefined} strokeDasharray={animate ? undefined : "2 6"} initial={{ strokeOpacity: 0.3 }} animate={{ strokeOpacity: e.outcome === i ? 0.85 : 0.3 }} transition={t(2.5)} />
      ))}

      {/* Sources */}
      {geo.sources.map((b, i) => {
        const on = e.source === i;
        return (
          <g key={sources[i].label}>
            <rect x={b.x} y={b.y} width={b.w} height={b.h} rx="5" fill="#0A1F1D" stroke={on ? "#D5B078" : "#F6F5EE"} strokeOpacity={on ? 0.9 : 0.18} style={{ transition: "stroke 400ms, stroke-opacity 400ms" }} />
            <text x={b.x + geo.pad} y={b.y + b.h / 2 - 3} fill="#F6F5EE" fillOpacity={on ? 1 : 0.7} fontSize={geo.labelSize} fontWeight="500">
              {sources[i].label}
            </text>
            <text x={b.x + geo.pad} y={b.y + b.h / 2 + 13} fill="#F6F5EE" fillOpacity="0.45" fontSize={geo.labelSize - 2}>
              {sources[i].sub}
            </text>
          </g>
        );
      })}

      {/* Engine */}
      <circle cx={engine.cx} cy={engine.cy} r={engine.r} fill="#0A1F1D" stroke="#F6F5EE" strokeOpacity="0.25" />
      {animate && (
        <motion.circle key={`pulse-${tick}`} cx={engine.cx} cy={engine.cy} r={engine.r} fill="none" stroke="#B5E8C8" initial={{ opacity: 0, scale: 1 }} animate={{ opacity: [0, 0.7, 0], scale: [1, 1, 1.28] }} transition={{ delay: 1.35, duration: 1.3, ease: "easeOut" }} style={{ transformBox: "view-box", transformOrigin: `${engine.cx}px ${engine.cy}px` }} />
      )}
      <g transform={`translate(${engine.cx - 13} ${engine.cy - 22})`}>
        <path d="M13 3.6A9.4 9.4 0 1 0 22.4 13" stroke="#F6F5EE" strokeWidth="2.6" strokeLinecap="round" fill="none" />
        <circle cx="19.9" cy="6.1" r="2.5" fill="#B5E8C8" />
      </g>
      <text x={engine.cx} y={engine.cy + 22} textAnchor="middle" fill="#F6F5EE" fillOpacity="0.7" fontSize="9.5" letterSpacing="1.4" fontFamily="var(--font-mono)">
        DUEORA ENGINE
      </text>

      {/* The three checks every event passes */}
      {geo.checks.map((c, i) => (
        <g key={checks[i]}>
          <motion.text key={`c${i}-${tick}`} x={c.x} y={c.y} textAnchor={c.anchor} fontSize={geo.checkSize} initial={{ fill: "rgba(246,245,238,0.4)" }} animate={{ fill: "rgba(181,232,200,1)" }} transition={t(1.45 + i * 0.36, 0.25)}>
            ✓ {checks[i]}
          </motion.text>
        </g>
      ))}

      {/* Outcomes */}
      {geo.outcomes.map((b, i) => {
        const on = e.outcome === i;
        return (
          <g key={outcomes[i]}>
            <motion.rect key={`o${i}-${tick}`} x={b.x} y={b.y} width={b.w} height={b.h} rx="5" initial={{ fill: "rgba(181,232,200,0)", stroke: "rgba(246,245,238,0.18)" }} animate={on ? { fill: "rgba(181,232,200,0.14)", stroke: "rgba(181,232,200,0.85)" } : {}} transition={t(3.55)} />
            <motion.circle key={`od${i}-${tick}`} cx={b.x + 14} cy={b.y + b.h / 2} r="3" initial={{ fill: "rgba(246,245,238,0.25)" }} animate={on ? { fill: "rgba(181,232,200,1)" } : {}} transition={t(3.55)} />
            <motion.text key={`ot${i}-${tick}`} x={b.x + 26} y={b.y + b.h / 2 + 4} fontSize="12" initial={{ fill: "rgba(246,245,238,0.62)" }} animate={on ? { fill: "rgba(246,245,238,1)" } : {}} transition={t(3.55)}>
              {outcomes[i]}
            </motion.text>
          </g>
        );
      })}

      {/* The travelling event: source → engine, then engine → outcome */}
      {animate && (
        <>
          <Token key={`a-${tick}`} path={geo.inPaths[e.source]} delay={0.25} travel={1.1} tone="gold" top={e.balance} bottom={e.status} />
          <Token key={`b-${tick}`} path={geo.outPaths[e.outcome]} delay={2.55} travel={1.05} tone="mint" top={e.balance} bottom={outcomes[e.outcome]} />
        </>
      )}
    </svg>
  );
}

function Token({ path, delay, travel, tone, top, bottom }: { path: string; delay: number; travel: number; tone: "gold" | "mint"; top: string; bottom: string }) {
  const stroke = tone === "gold" ? "#D5B078" : "#B5E8C8";
  return (
    <g
      className="hero-token"
      style={{
        offsetPath: `path("${path}")`,
        offsetRotate: "0deg",
        opacity: 0,
        animation: `token-travel ${travel}s cubic-bezier(0.65,0,0.35,1) ${delay}s both, token-fade ${travel + 0.35}s linear ${delay - 0.15}s both`,
      }}
    >
      <rect x="-64" y="-18" width="128" height="36" rx="5" fill="#102B29" stroke={stroke} />
      <text x="-55" y="-3" fill="#F6F5EE" fontSize="12" fontWeight="600" fontFamily="var(--font-mono)">
        {top}
      </text>
      <text x="-55" y="11" fill="#F6F5EE" fillOpacity="0.7" fontSize="9">
        {bottom}
      </text>
    </g>
  );
}

export function HeroResolutionNetwork() {
  const { ref, tick, playing, wanted, setWanted, reduced } = usePlayback(STEP_MS);
  const e = events[tick % events.length];

  return (
    <figure ref={ref} className="on-forest relative overflow-hidden rounded-xl bg-forest text-ivory shadow-[0_40px_80px_-40px_rgba(16,43,41,0.55)]">
      <div className="grid-paper absolute inset-0" aria-hidden />
      <div className="relative p-5 sm:p-6">
        <div className="flex items-center justify-between gap-4">
          <p className="label-mono flex items-center gap-2 text-ivory/70">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-gold" />
            Illustrative demo data
          </p>
          {!reduced && (
            <button
              type="button"
              onClick={() => setWanted((p) => !p)}
              className="inline-flex h-8 items-center gap-1.5 rounded border border-ivory/20 px-2.5 text-xs text-ivory/75 transition-colors hover:border-ivory/50 hover:text-ivory"
              aria-label={wanted ? "Pause animation" : "Play animation"}
            >
              {wanted ? <Pause aria-hidden className="h-3 w-3" /> : <Play aria-hidden className="h-3 w-3" />}
              {wanted ? "Pause" : "Play"}
            </button>
          )}
        </div>

        <div className="mt-4 hidden sm:block">
          <Network geo={wide} tick={tick} animate={playing} />
        </div>
        <div className="mt-4 sm:hidden">
          <Network geo={tall} tick={tick} animate={playing} />
        </div>

        {/* The same information as text: readable without any motion. */}
        <div className="mt-4 grid gap-1 border-t border-ivory/15 pt-4 text-[13px] leading-snug sm:grid-cols-[auto_1fr] sm:gap-x-4">
          <p className="label-mono pt-0.5 text-ivory/60">This event</p>
          <p className={clsx("min-h-[2.6em] text-ivory/85")}>
            {sources[e.source].label.replace(/s$/, "")} · {e.balance} · {e.status.toLowerCase()} →{" "}
            <span className="text-mint">{outcomes[e.outcome]}</span>. <span className="text-ivory/60">{e.why}</span>
          </p>
        </div>

        <div className="sr-only">
          <p>
            Diagram: fictional loan accounts, unpaid invoices and outstanding bills travel to the Dueora
            engine. Each is checked for account eligibility, communication rules and available resolution
            options, then routed to one of five outcomes.
          </p>
          <ul>
            {events.map((ev) => (
              <li key={ev.balance}>
                {sources[ev.source].label}, {ev.balance}, {ev.status}: {outcomes[ev.outcome]}. {ev.why}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <figcaption className="relative border-t border-ivory/15 px-5 py-3 text-xs text-ivory/65 sm:px-6">
        Simulated sequence with fictional balances. Not live data and not a measure of performance.
      </figcaption>
    </figure>
  );
}
