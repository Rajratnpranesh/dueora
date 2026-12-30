"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { Container } from "@/components/ui/primitives";
import { DueoraSymbol } from "@/components/site/DueoraWordmark";
import { spring } from "@/lib/motion";

const audiences = [
  { name: "Lenders", line: "Portfolios, servicing and recoveries", y: 70 },
  { name: "Businesses", line: "Invoices in, bills out", y: 210 },
  { name: "People", line: "Plans, options and support", y: 350 },
] as const;

const W = 1000;
const H = 420;
const SX = 800; // where the pathways meet
const SY = 210;
const pathFor = (y: number) => `M330,${y} C560,${y} 560,${SY} ${SX - 46},${SY}`;

function Pathway({ p, i }: { p: MotionValue<number>; i: number }) {
  const a = audiences[i];
  const from = 0.12 + i * 0.14;
  const label = useTransform(p, [from - 0.1, from], [0, 1]);
  const x = useTransform(p, [from - 0.1, from], [-16, 0]);
  const draw = useTransform(p, [from, from + 0.3], [1, 0]);
  const d = pathFor(a.y);
  return (
    <>
      <motion.path d={d} fill="none" stroke="#B5E8C8" strokeWidth="1.5" pathLength={1} strokeDasharray="1" style={{ strokeDashoffset: draw }} />
      {/* A financial event travelling the pathway once it is drawn. */}
      <circle r="4.5" fill="#D5B078" className="network-dot" style={{ offsetPath: `path("${d}")`, animationDelay: `${i * 1.1}s` }} />
      <motion.g style={{ opacity: label, x }}>
        <text x="0" y={a.y - 2} fill="#F6F5EE" fontSize="44" fontWeight="800" letterSpacing="-1.6" style={{ fontFamily: "var(--font-display)" }}>
          {a.name}
        </text>
        <text x="2" y={a.y + 26} fill="#F6F5EE" fillOpacity="0.62" fontSize="15">
          {a.line}
        </text>
      </motion.g>
    </>
  );
}

/** The brand transition: three audiences, three pathways, one meeting point. */
export function AudienceNetwork() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.9"] });
  const smooth = useSpring(scrollYProgress, spring.scroll);
  const fixed = useTransform(scrollYProgress, () => 1);
  const p = reduced ? fixed : smooth;
  const symbol = useTransform(p, [0.62, 0.8], [0, 1]);
  const symbolScale = useTransform(p, [0.62, 0.8], [0.6, 1]);
  const stem = useTransform(p, [0.78, 1], [0, 1]);

  return (
    <section ref={ref} aria-labelledby="network-title" className="on-forest relative overflow-hidden bg-forest text-ivory">
      <div className="grid-paper absolute inset-0" aria-hidden />
      <Container className="relative pb-0 pt-24 sm:pt-32">
        <h2 id="network-title" className="display t-section max-w-[12ch]">
          One platform. Every path to repayment.
        </h2>

        {/* Wide screens: the converging diagram */}
        <div className="relative mt-16 hidden md:block">
          <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-label="Lenders, businesses and people each follow a pathway that converges on Dueora">
            {audiences.map((_, i) => (
              <Pathway key={i} p={p} i={i} />
            ))}
            <motion.g style={{ opacity: symbol, scale: symbolScale }}>
              <circle cx={SX} cy={SY} r="46" fill="#0A1F1D" stroke="#B5E8C8" strokeOpacity="0.5" />
              <g transform={`translate(${SX - 22} ${SY - 22}) scale(1.375)`}>
                <path d="M5.2 19.6A11.2 11.2 0 0 1 20.9 5.5" stroke="#F6F5EE" strokeWidth="5.2" strokeLinecap="round" fill="none" />
                <path d="M26.8 12.4A11.2 11.2 0 0 1 11.1 26.5" stroke="#B5E8C8" strokeWidth="5.2" strokeLinecap="round" fill="none" />
              </g>
            </motion.g>
            <motion.path d={`M${SX},${SY + 46} L${SX},${H}`} stroke="#B5E8C8" strokeWidth="1.5" style={{ pathLength: stem }} />
          </svg>
        </div>

        {/* Small screens: the same idea as a vertical sequence */}
        <ol className="relative mt-12 md:hidden">
          {audiences.map((a) => (
            <li key={a.name} className="relative border-l border-mint/60 pb-9 pl-6">
              <span aria-hidden className="absolute -left-[5px] top-3 h-[9px] w-[9px] rounded-full bg-gold" />
              <span className="display block text-[2.4rem]">{a.name}</span>
              <span className="mt-1 block text-[15px] text-ivory/65">{a.line}</span>
            </li>
          ))}
          <li className="relative flex items-center gap-4 border-l border-mint/60 pb-12 pl-6">
            <span className="-ml-[49px] flex h-[50px] w-[50px] items-center justify-center rounded-full border border-mint/50 bg-forest-deep">
              <DueoraSymbol tone="dark" />
            </span>
            <span className="text-[15px] text-ivory/75">One connected platform</span>
          </li>
        </ol>
      </Container>
    </section>
  );
}
