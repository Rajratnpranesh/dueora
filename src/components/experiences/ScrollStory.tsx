"use client";

import {
  AnimatePresence,
  motion,
  motionValue,
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import clsx from "clsx";
import { useMemo, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/primitives";
import { AUDIENCE_EVENT, audiences, scenes, type AudienceId } from "@/content/story";
import { duration, ease, spring } from "@/lib/motion";

const N = scenes.length;
/** Position inside scene `i`, where f runs 0 → 1 across that scene. */
const at = (i: number, f: number) => (i + f) / N;

const INK = "#142A25";
const GREEN = "#27704B";

const tiles = [
  { label: "Loan system", tag: "API", from: [26, 26, -6] },
  { label: "Accounting", tag: "API", from: [262, 18, 5] },
  { label: "CRM", tag: "Webhook", from: [150, 116, -4] },
  { label: "Payments", tag: "API", from: [300, 168, 7] },
  { label: "SMS vendor", tag: "CSV", from: [38, 232, 4] },
  { label: "Call center", tag: "SFTP", from: [214, 296, -5] },
] as const;

const loose = [
  { label: "Overdue invoice", x: 150, y: 44 },
  { label: "Missed call", x: 316, y: 96 },
  { label: "Unanswered email", x: 40, y: 150 },
  { label: "Unmatched payment", x: 96, y: 330 },
] as const;

const checks = ["Account validation", "Policy controls", "Communication decisions", "Human review"] as const;
const written = ["Account status updated", "Payment recorded", "Reporting refreshed", "Audit history saved"] as const;

const TILE_W = 112;
const TILE_H = 44;
const tileY = (i: number) => 14 + i * 64;

function Tile({ p, i }: { p: MotionValue<number>; i: number }) {
  const t = tiles[i];
  const span = [at(1, 0.02), at(1, 0.4)];
  const x = useTransform(p, span, [t.from[0], 16], { clamp: true });
  const y = useTransform(p, span, [t.from[1], tileY(i)], { clamp: true });
  const rotate = useTransform(p, span, [t.from[2], 0], { clamp: true });
  const line = useTransform(p, [at(1, 0.38), at(1, 0.6)], [0, 1]);
  const lineColor = useTransform(p, [at(4, 0.05 + i * 0.06), at(4, 0.2 + i * 0.06)], ["rgba(23,37,34,0.45)", GREEN]);
  const done = useTransform(p, [at(4, 0.1 + i * 0.06), at(4, 0.25 + i * 0.06)], [0, 1]);
  const cy = tileY(i) + TILE_H / 2;
  return (
    <>
      <motion.path d={`M${16 + TILE_W},${cy} L176,${cy}`} strokeWidth="1.5" fill="none" style={{ pathLength: line, stroke: lineColor, opacity: line }} />
      <motion.text x="152" y={cy - 6} textAnchor="middle" fontSize="9.5" fill={INK} fillOpacity="0.6" fontFamily="var(--font-mono)" style={{ opacity: line }}>
        {t.tag}
      </motion.text>
      <motion.g style={{ x, y, rotate }}>
        <rect width={TILE_W} height={TILE_H} rx="5" fill="#F6F5EE" stroke={INK} strokeOpacity="0.35" />
        <text x="12" y="27" fontSize="13" fontWeight="500" fill={INK}>
          {t.label}
        </text>
        <motion.g style={{ opacity: done }}>
          <circle cx={TILE_W - 2} cy="2" r="8" fill={GREEN} />
          <path d={`M${TILE_W - 6},2 l3,3 l5,-6`} stroke="#F6F5EE" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        </motion.g>
      </motion.g>
    </>
  );
}

function Row({ p, i, scene, label, tick }: { p: MotionValue<number>; i: number; scene: number; label: string; tick?: boolean }) {
  const enter = useTransform(p, [at(scene, 0.12 + i * 0.1), at(scene, 0.26 + i * 0.1), at(scene + 1, -0.02), at(scene + 1, 0.1)], [0, 1, 1, 0]);
  const x = useTransform(p, [at(scene, 0.12 + i * 0.1), at(scene, 0.26 + i * 0.1)], [10, 0]);
  return (
    <motion.g style={{ opacity: enter, x }}>
      <rect x="216" y={176 + i * 34} width="212" height="27" rx="13.5" fill={tick ? "rgba(181,232,200,0.5)" : "#F6F5EE"} stroke={tick ? GREEN : INK} strokeOpacity={tick ? 0.6 : 0.3} />
      <text x="232" y={194 + i * 34} fontSize="12.5" fill={INK}>
        {tick ? "✓ " : ""}
        {label}
      </text>
    </motion.g>
  );
}

function Bubble({ p, i, lines, mine, y, w }: { p: MotionValue<number>; i: number; lines: string[]; mine?: boolean; y: number; w: number }) {
  const o = useTransform(p, [at(3, 0.06 + i * 0.16), at(3, 0.2 + i * 0.16), at(4, -0.02), at(4, 0.1)], [0, 1, 1, 0]);
  const dy = useTransform(p, [at(3, 0.06 + i * 0.16), at(3, 0.2 + i * 0.16)], [10, 0]);
  const x = mine ? 428 - w : 216;
  const h = 16 + lines.length * 16;
  return (
    <motion.g style={{ opacity: o, y: dy }}>
      <rect x={x} y={y} width={w} height={h} rx="8" fill={mine ? "#102B29" : "#FFFFFF"} stroke={INK} strokeOpacity={mine ? 0 : 0.18} />
      {lines.map((l, k) => (
        <text key={l} x={x + 11} y={y + 20 + k * 16} fontSize="12" fill={mine ? "#F6F5EE" : INK}>
          {l}
        </text>
      ))}
    </motion.g>
  );
}

/** One SVG stage. Everything in it is a pure function of scroll progress. */
export function StoryStage({ p }: { p: MotionValue<number> }) {
  const looseOpacity = useTransform(p, [0, at(1, 0.05), at(1, 0.3)], [1, 1, 0]);
  const bar = useTransform(p, [at(1, 0.25), at(1, 0.45)], [0, 1]);
  const engine = useTransform(p, [at(2, 0), at(2, 0.18)], [0, 1]);
  const engineScale = useTransform(p, [at(2, 0), at(2, 0.18)], [0.7, 1]);
  const link = useTransform(p, [at(2, 0.02), at(2, 0.16)], [0, 1]);
  const zoom = useTransform(p, [at(5, 0.02), at(5, 0.4)], [1, 0.56]);
  // Motion scales SVG groups about their own centre, so these offsets re-centre the
  // shrunken network at the top of the stage.
  const zx = useTransform(p, [at(5, 0.02), at(5, 0.4)], [0, 3]);
  const zy = useTransform(p, [at(5, 0.02), at(5, 0.4)], [0, -75]);
  const ring = useTransform(p, [at(5, 0.3), at(5, 0.52)], [0, 1]);

  return (
    <svg viewBox="0 0 440 400" className="block h-auto w-full" aria-hidden focusable="false">
      <motion.g style={{ scale: zoom, x: zx, y: zy }}>
        {/* Scene A: loose ends */}
        <motion.g style={{ opacity: looseOpacity }}>
          {loose.map((l) => (
            <g key={l.label}>
              <rect x={l.x} y={l.y} width={l.label.length * 7.3 + 30} height="22" rx="11" fill="none" stroke="#B48A45" strokeDasharray="3 3" />
              <circle cx={l.x + 11} cy={l.y + 11} r="3" fill="#D5B078" />
              <text x={l.x + 20} y={l.y + 15} fontSize="11" fill={INK} fillOpacity="0.75">
                {l.label}
              </text>
            </g>
          ))}
        </motion.g>

        {/* Scene B: integration layer */}
        <motion.g style={{ opacity: bar }}>
          <rect x="176" y="14" width="26" height="364" rx="5" fill="#102B29" />
          <text transform="translate(193 196) rotate(-90)" textAnchor="middle" fontSize="9.5" letterSpacing="1.6" fill="#F6F5EE" fontFamily="var(--font-mono)">
            DUEORA INTEGRATION LAYER
          </text>
        </motion.g>
        {tiles.map((_, i) => (
          <Tile key={i} p={p} i={i} />
        ))}

        {/* Scene C: engine and checks */}
        <motion.path d="M202,96 L262,96" stroke={GREEN} strokeWidth="1.5" fill="none" style={{ pathLength: link, opacity: link }} />
        <motion.g style={{ opacity: engine, scale: engineScale }}>
          <circle cx="308" cy="96" r="46" fill="#102B29" />
          <g transform="translate(295 74)">
            <path d="M13 3.6A9.4 9.4 0 1 0 22.4 13" stroke="#F6F5EE" strokeWidth="2.6" strokeLinecap="round" fill="none" />
            <circle cx="19.9" cy="6.1" r="2.5" fill="#B5E8C8" />
          </g>
          <text x="308" y="118" textAnchor="middle" fontSize="9" letterSpacing="1.4" fill="#F6F5EE" fillOpacity="0.75" fontFamily="var(--font-mono)">
            ENGINE
          </text>
        </motion.g>
        {checks.map((c, i) => (
          <Row key={c} p={p} i={i} scene={2} label={c} />
        ))}

        {/* Scene D: conversation */}
        <Bubble p={p} i={0} y={172} w={178} lines={["Reminder sent in a", "permitted contact window."]} />
        <Bubble p={p} i={1} y={232} w={168} mine lines={["I lost my job. I can't", "pay it all right now."]} />
        <Bubble p={p} i={2} y={292} w={204} lines={["Here are the options approved", "for your account, or you can", "talk to a person."]} />

        {/* Scene E: written back */}
        {written.map((w, i) => (
          <Row key={w} p={p} i={i} scene={4} label={w} tick />
        ))}
      </motion.g>

      {/* Scene F: the wider ecosystem */}
      <motion.g style={{ opacity: ring }}>
        {audiences.map((a, i) => {
          const x = 14 + i * 142;
          return (
            <g key={a.id}>
              <path d={`M220,236 C220,270 ${x + 64},262 ${x + 64},300`} stroke={GREEN} strokeWidth="1.5" fill="none" strokeDasharray="2 6" />
              <rect x={x} y="300" width="128" height="58" rx="6" fill="#102B29" />
              <text x={x + 64} y="325" textAnchor="middle" fontSize="12.5" fontWeight="500" fill="#F6F5EE">
                {a.label}
              </text>
              <text x={x + 64} y="343" textAnchor="middle" fontSize="10.5" fill="#B5E8C8">
                {a.product}
              </text>
            </g>
          );
        })}
      </motion.g>
    </svg>
  );
}

function AudienceButtons() {
  const choose = (id: AudienceId) => {
    window.dispatchEvent(new CustomEvent(AUDIENCE_EVENT, { detail: id }));
    document.getElementById("solutions")?.scrollIntoView();
  };
  return (
    <div className="mt-6 flex flex-wrap gap-2">
      {audiences.map((a) => (
        <button
          key={a.id}
          type="button"
          onClick={() => choose(a.id)}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-ink/25 px-4 text-sm font-medium transition-colors hover:border-ink hover:bg-ink/[0.03]"
        >
          {a.label} <ArrowRight aria-hidden className="h-3.5 w-3.5" />
        </button>
      ))}
    </div>
  );
}

/**
 * The stage is a few hundred animated nodes, so it is only mounted once it is
 * near the viewport. The box keeps its shape meanwhile, so nothing shifts.
 */
function StageFrame({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { once: true, margin: "600px 0px" });
  return (
    <div ref={ref} className="rounded-xl border border-ink/10 bg-ivory p-4 sm:p-6">
      <div className="aspect-[440/400]">{near && children}</div>
      <p className="label-mono mt-3 flex items-center gap-2 text-muted">
        <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-gold" />
        Illustrative diagram
      </p>
    </div>
  );
}

/** Non-sticky version: one frame per scene. Used on small screens and for reduced motion. */
function StaticStory() {
  const values = useMemo(() => scenes.map((_, i) => motionValue(at(i, 0.8))), []);
  return (
    <ol className="space-y-14">
      {scenes.map((s, i) => (
        <li key={s.id} className="grid items-center gap-6 md:grid-cols-2 md:gap-10">
          <div>
            <p className="label-mono text-mint-deep">{s.name}</p>
            <h3 className="mt-3 text-[1.7rem] font-semibold leading-tight tracking-tight">{s.title}</h3>
            <p className="mt-3 text-[15.5px] leading-relaxed text-muted">{s.body}</p>
            {s.id === "expansion" && <AudienceButtons />}
          </div>
          <StageFrame>
            <StoryStage p={values[i]} />
          </StageFrame>
        </li>
      ))}
    </ol>
  );
}

function StickyStory() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, spring.scroll);
  const [active, setActive] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const i = Math.min(N - 1, Math.max(0, Math.floor(v * N)));
    setActive((prev) => (prev === i ? prev : i));
  });

  const jump = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const travel = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + travel * at(i, 0.8) });
  };

  const scene = scenes[active];

  return (
    <div ref={ref} style={{ height: `${N * 80}vh` }} className="relative">
      <div className="sticky top-[68px] flex h-[calc(100vh-68px)] items-center">
        <Container className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-center gap-12">
          <div className="flex gap-7">
            <ol className="flex flex-col justify-center gap-1" aria-label="Story scenes">
              {scenes.map((s, i) => (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => jump(i)}
                    aria-current={i === active ? "step" : undefined}
                    aria-label={`Go to scene ${i + 1}: ${s.name}`}
                    className="group flex h-8 w-5 items-center justify-center rounded"
                  >
                    <span
                      className={clsx(
                        "block w-0.5 rounded-full transition-all duration-300",
                        i === active ? "h-7 bg-forest" : i < active ? "h-4 bg-mint-deep" : "h-4 bg-ink/20 group-hover:bg-ink/50",
                      )}
                    />
                  </button>
                </li>
              ))}
            </ol>
            <div className="min-h-[19rem]" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={scene.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: duration.component, ease: ease.out }}
                >
                  <p className="label-mono text-mint-deep">{scene.name}</p>
                  <h3 className="display mt-4 text-4xl xl:text-[2.75rem]">{scene.title}</h3>
                  <p className="mt-5 max-w-md text-[17px] leading-relaxed text-muted">{scene.body}</p>
                  {scene.id === "expansion" && <AudienceButtons />}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          <div className="mx-auto w-full max-w-[min(100%,calc((100vh-190px)*1.1))]">
            <StageFrame>
              <StoryStage p={p} />
            </StageFrame>
          </div>
        </Container>
      </div>
    </div>
  );
}

export function ScrollStory() {
  const reduced = useReducedMotion();
  return (
    <section id="how-it-works" aria-labelledby="story-title" className="bg-ivory-dim">
      <Container className="pb-4 pt-20 sm:pt-28">
        <h2 id="story-title" className="display max-w-3xl text-[2.1rem] sm:text-5xl">
          Financial recovery is fragmented.
          <br />
          It doesn&apos;t have to be.
        </h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
          Follow one account from disconnected systems to a recorded resolution.
          <span className="hidden lg:inline"> Scroll at your own pace.</span>
        </p>
      </Container>

      {reduced ? (
        <Container className="py-14">
          <StaticStory />
        </Container>
      ) : (
        <>
          <div className="hidden lg:block">
            <StickyStory />
          </div>
          <Container className="py-14 lg:hidden">
            <StaticStory />
          </Container>
        </>
      )}
    </section>
  );
}
