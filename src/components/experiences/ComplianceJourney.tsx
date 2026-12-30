"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { Check, Hand, Minus, UserRound } from "lucide-react";
import clsx from "clsx";
import { useEffect, useRef, useState } from "react";
import { duration } from "@/lib/motion";

const gates = [
  "Identity and account eligibility",
  "Communication permissions",
  "Policy controls",
  "Contact preferences",
  "Dispute and hardship detection",
  "Payment authorization",
  "Human review",
  "Audit history",
] as const;

type State = "passed" | "held" | "flagged" | "waiting" | "skipped" | "recorded";

type Sample = {
  id: string;
  label: string;
  kind: "normal" | "exception";
  /** What each checkpoint concludes, in order. */
  states: State[];
  result: string;
  detail: string;
};

/** Illustrative events and rules. Examples only, not legal guidance. */
const samples: Sample[] = [
  {
    id: "reminder",
    label: "Send a payment reminder by SMS at 2:15 pm",
    kind: "normal",
    states: ["passed", "passed", "passed", "passed", "passed", "skipped", "skipped", "recorded"],
    result: "Authorized and sent",
    detail: "A normal account action. Every automated checkpoint passed, no payment is being taken, and a routine reminder does not need a person's sign-off.",
  },
  {
    id: "late-call",
    label: "Place a call at 9:40 pm",
    kind: "exception",
    states: ["passed", "passed", "passed", "held", "skipped", "skipped", "skipped", "recorded"],
    result: "Held at contact preferences",
    detail: "Outside the contact window in the client's policy and the customer's preferences. The call is not placed; it is rescheduled for a permitted time, and the hold is logged.",
  },
  {
    id: "hardship",
    label: "Offer a payment plan after a customer mentions losing their job",
    kind: "exception",
    states: ["passed", "passed", "passed", "passed", "flagged", "skipped", "waiting", "recorded"],
    result: "Waiting for a person",
    detail: "An exception. Hardship was detected, so automation stops and the account waits at human review. Nothing is offered or promised until a reviewer decides.",
  },
];

const stateText: Record<State, string> = {
  passed: "Passed",
  held: "Stopped here",
  flagged: "Flagged",
  waiting: "Waiting for review",
  skipped: "Not required",
  recorded: "Recorded",
};

export function ComplianceJourney({ as: H = "h3" }: { as?: "h2" | "h3" }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-20% 0px" });
  const reduced = useReducedMotion();
  const [sampleId, setSampleId] = useState(samples[0].id);
  const [at, setAt] = useState(0);
  const sample = samples.find((s) => s.id === sampleId)!;
  const finished = at >= gates.length;

  // The event moves through one checkpoint at a time.
  useEffect(() => {
    if (reduced) return setAt(gates.length);
    if (!inView || finished) return;
    const id = window.setTimeout(() => setAt((a) => a + 1), 520);
    return () => window.clearTimeout(id);
  }, [inView, at, finished, reduced]);

  const pick = (id: string) => {
    setSampleId(id);
    setAt(reduced ? gates.length : 0);
  };

  return (
    <div ref={ref} className="rounded-xl border border-ivory/15 bg-forest-deep/70 p-5 sm:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <H className="font-display text-2xl font-bold tracking-tight">Follow an action through the checkpoints</H>
        <p className="label-mono flex items-center gap-2 text-ivory/65">
          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-gold" />
          Illustrative rules
        </p>
      </div>

      <fieldset className="mt-5">
        <legend className="sr-only">Proposed action</legend>
        <div className="flex flex-wrap gap-2">
          {samples.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={s.id === sampleId}
              onClick={() => pick(s.id)}
              className={clsx(
                "min-h-[44px] rounded-lg border px-3.5 py-2 text-left text-sm transition-colors duration-200",
                s.id === sampleId ? "border-mint bg-mint text-forest" : "border-ivory/20 text-ivory/75 hover:border-ivory/50 hover:text-ivory",
              )}
            >
              <span className="label-mono mb-0.5 block !text-[9.5px] opacity-75">{s.kind === "normal" ? "Normal action" : "Exception"}</span>
              {s.label}
            </button>
          ))}
        </div>
      </fieldset>

      <ol className="mt-7 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
        {gates.map((g, i) => {
          const reached = i < at;
          const checking = !finished && i === at;
          const state = reached ? sample.states[i] : null;
          const good = state === "passed" || state === "recorded";
          const stop = state === "held" || state === "flagged" || state === "waiting";
          return (
            <li
              key={g}
              className={clsx(
                "relative flex min-h-[124px] flex-col rounded-lg border p-3 transition-colors duration-300",
                good && "border-mint/60 bg-mint/10",
                stop && "border-gold bg-gold/15",
                checking && "border-ivory/60",
                (!state || state === "skipped") && !checking && "border-ivory/15",
              )}
            >
              <span
                aria-hidden
                className={clsx(
                  "flex h-5 w-5 items-center justify-center rounded-full",
                  good && "bg-mint text-forest",
                  stop && "bg-gold text-forest",
                  state === "skipped" && "border border-ivory/25 text-ivory/50",
                  checking && "border border-ivory/60",
                )}
              >
                {good && <Check className="h-3 w-3" strokeWidth={3} />}
                {state === "held" && <Hand className="h-3 w-3" />}
                {(state === "flagged" || state === "waiting") && <UserRound className="h-3 w-3" />}
                {state === "skipped" && <Minus className="h-3 w-3" />}
                {checking && <motion.span className="h-1.5 w-1.5 rounded-full bg-ivory" animate={{ opacity: [1, 0.2, 1] }} transition={{ duration: 0.52, repeat: Infinity }} />}
              </span>
              <span className={clsx("mt-3 flex-1 text-[13.5px] font-semibold leading-tight", !state || state === "skipped" ? "text-ivory/60" : "text-ivory")}>{g}</span>
              <span className="mt-2 text-xs text-ivory/65">{state ? stateText[state] : checking ? "Checking…" : "Pending"}</span>
            </li>
          );
        })}
      </ol>

      <div className="mt-6 min-h-[5.5rem] border-t border-ivory/15 pt-5" aria-live="polite">
        {finished && (
          <motion.div key={sample.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: duration.component }}>
            <p className={clsx("font-display text-2xl font-bold tracking-tight", sample.kind === "normal" ? "text-mint" : "text-gold")}>{sample.result}</p>
            <p className="mt-1.5 max-w-3xl text-[15px] leading-relaxed text-ivory/75">{sample.detail}</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
