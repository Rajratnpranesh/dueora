"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Play, RotateCcw } from "lucide-react";
import clsx from "clsx";
import { useEffect, useRef, useState } from "react";
import { ChartTable, Legend, PreviewFrame, axisTick, chart, tooltipStyle } from "@/components/ui/chart";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { TabList, TabPanel } from "@/components/ui/Tabs";
import { STEPS, aging, calendar, forecast, packet, payables, receivables, tone, type Tone } from "@/content/business";
import { usd } from "@/lib/roi";
import { duration } from "@/lib/motion";

const views = [
  { id: "ar", label: "Receivables" },
  { id: "ap", label: "Payables" },
] as const;
type ViewId = (typeof views)[number]["id"];

const toneClass: Record<Tone, string> = {
  done: "border-mint-deep bg-mint/70 text-forest",
  progress: "border-mint-deep/60 text-mint-deep",
  review: "border-[#B48A45] bg-gold/25 text-[#5E4318]",
  open: "border-ink/25 text-ink/70",
};

export function BusinessFinanceDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-25% 0px", once: true });
  const reduced = useReducedMotion();
  const [view, setView] = useState<ViewId>("ar");
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);
  const [selected, setSelected] = useState(receivables[0].id);
  const [checked, setChecked] = useState<string[]>([]);
  const [asked, setAsked] = useState(false);

  const items = view === "ar" ? receivables : payables;
  const current = items.find((i) => i.id === selected) ?? items[0];
  const last = STEPS - 1;

  // Play the sample week once when the dashboard first scrolls into view.
  useEffect(() => {
    if (inView && !reduced) setRunning(true);
    if (inView && reduced) setStep(last);
  }, [inView, reduced, last]);

  useEffect(() => {
    if (!running) return;
    if (step >= last) return setRunning(false);
    const id = window.setTimeout(() => setStep((s) => s + 1), 1500);
    return () => window.clearTimeout(id);
  }, [running, step, last]);

  const changeView = (v: ViewId) => {
    setView(v);
    setSelected((v === "ar" ? receivables : payables)[0].id);
  };
  const replay = () => {
    setStep(0);
    setRunning(true);
  };

  const sum = (pred: (s: string) => boolean) => items.filter((i) => pred(i.statuses[step])).reduce((a, i) => a + i.amount, 0);
  const openAmount = sum((s) => s !== "Paid");
  const paidAmount = sum((s) => s === "Paid");
  const inReview = items.filter((i) => tone(i.statuses[step]) === "review");
  const agingTotal = aging.reduce((a, b) => a + b.amount, 0);

  return (
    <div ref={ref}>
      <PreviewFrame title="Business · Sample company workspace">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 px-4 py-3">
          <TabList label="Ledger" tabs={views} value={view} onChange={changeView} idBase="biz" variant="pill" className="-ml-1" />
          <div className="flex items-center gap-3">
            <p className="font-mono text-xs text-muted" aria-live="polite">
              Sample week · day {step * 2 + 1}
            </p>
            {!reduced && (
              <button type="button" onClick={replay} className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-ink/20 px-3 text-xs font-medium hover:border-ink">
                {step >= last ? <RotateCcw aria-hidden className="h-3 w-3" /> : <Play aria-hidden className="h-3 w-3" />}
                {step >= last ? "Replay week" : "Play week"}
              </button>
            )}
          </div>
        </div>

        <TabPanel idBase="biz" activeId={view}>
          <dl className="grid grid-cols-3 gap-px border-b border-ink/10 bg-ink/10">
            {[
              [view === "ar" ? "Outstanding receivables" : "Upcoming payables", openAmount, true],
              [view === "ar" ? "Collected this week" : "Paid this week", paidAmount, true],
              [view === "ar" ? "In dispute review" : "On revised terms", view === "ar" ? inReview.length : items.filter((i) => /Revised|Terms/.test(i.statuses[step])).length, false],
            ].map(([label, value, money]) => (
              <div key={label as string} className="bg-ivory p-3.5 sm:p-4">
                <dt className="text-xs leading-tight text-muted">{label}</dt>
                <dd className="mt-1 text-lg font-semibold tabular-nums tracking-tight sm:text-2xl">
                  <AnimatedNumber value={value as number} format={money ? usd : (n) => String(Math.round(n))} />
                </dd>
              </div>
            ))}
          </dl>

          <div className="grid gap-px bg-ink/10 md:grid-cols-[1.25fr_1fr]">
            {/* Items */}
            <div className="bg-ivory p-3 sm:p-4">
              <p className="px-1 text-[13px] font-medium">{view === "ar" ? "Open invoices" : "Bills"} · select one for its activity</p>
              <ul className="mt-2 space-y-1.5">
                {items.map((it) => {
                  const status = it.statuses[step];
                  const isSel = it.id === current.id;
                  return (
                    <li key={it.id}>
                      <button
                        type="button"
                        aria-pressed={isSel}
                        onClick={() => setSelected(it.id)}
                        className={clsx(
                          "grid w-full grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 rounded-md border px-3 py-2 text-left text-[13px] transition-colors",
                          isSel ? "border-forest bg-white" : "border-ink/10 hover:border-ink/30",
                        )}
                      >
                        <span className="min-w-0">
                          <span className="block truncate font-medium">{it.party}</span>
                          <span className="block text-xs text-muted">
                            {it.id} · {it.note}
                          </span>
                        </span>
                        <span className="text-right">
                          <span className="block font-mono">{usd(it.amount)}</span>
                          <AnimatePresence mode="wait" initial={false}>
                            <motion.span
                              key={status}
                              initial={{ opacity: 0, y: 4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -4 }}
                              transition={{ duration: duration.hover }}
                              className={clsx("mt-0.5 inline-block rounded-full border px-2 py-px text-[11px] font-medium", toneClass[tone(status)])}
                            >
                              {status}
                            </motion.span>
                          </AnimatePresence>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Activity */}
            <div className="bg-ivory p-4 sm:p-5" aria-live="polite">
              <p className="text-[13px] font-medium">
                Activity · {current.id}
              </p>
              <p className="text-xs text-muted">{current.party}</p>
              <ol className="mt-3">
                {current.activity.slice(0, step + 1).map((a, i) => (
                  <motion.li
                    key={`${current.id}-${i}`}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: duration.component }}
                    className="relative flex gap-3 pb-3 text-[13px] leading-snug last:pb-0"
                  >
                    {i < step && <span aria-hidden className="absolute left-[3px] top-3 h-full w-px bg-ink/15" />}
                    <span aria-hidden className={clsx("relative mt-1.5 h-[7px] w-[7px] shrink-0 rounded-full", i === step ? "bg-mint-deep" : "bg-ink/25")} />
                    <span className={i === step ? "text-ink" : "text-muted"}>
                      <span className="mr-1.5 font-mono text-[11px] text-muted">Day {i * 2 + 1}</span>
                      {a}
                    </span>
                  </motion.li>
                ))}
              </ol>
            </div>
          </div>

          <div className="grid gap-px border-t border-ink/10 bg-ink/10 md:grid-cols-[1.25fr_1fr]">
            <div className="bg-ivory p-4 sm:p-5">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="text-[13px] font-medium">Cash-flow forecast</p>
                  <p className="text-xs text-muted">Sample, $ thousands per week</p>
                </div>
                <Legend items={[{ label: "Expected in", color: chart.primary }, { label: "Due out", color: chart.secondary }]} />
              </div>
              <div className="mt-3 h-36" role="img" aria-label="Bar chart comparing sample expected inflows and outflows over six weeks">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={forecast} margin={{ top: 6, right: 6, left: -22, bottom: 0 }} barGap={2}>
                    <CartesianGrid stroke={chart.grid} vertical={false} />
                    <XAxis dataKey="week" tick={axisTick} tickLine={false} axisLine={false} />
                    <YAxis tick={axisTick} tickLine={false} axisLine={false} width={48} />
                    <Tooltip {...tooltipStyle} formatter={(v, n) => [`$${v}k`, n]} />
                    <Bar dataKey="inflow" name="Expected in" fill={chart.primary} radius={[4, 4, 0, 0]} maxBarSize={14} isAnimationActive={false} />
                    <Bar dataKey="outflow" name="Due out" fill={chart.secondary} radius={[4, 4, 0, 0]} maxBarSize={14} isAnimationActive={false} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <ChartTable caption="Sample cash-flow forecast in thousands of dollars" head={["Week", "Expected in", "Due out"]} rows={forecast.map((f) => [f.week, `$${f.inflow}k`, `$${f.outflow}k`])} />
            </div>

            <div className="bg-ivory p-4 sm:p-5">
              {view === "ar" ? (
                <>
                  <p className="text-[13px] font-medium">Invoice aging</p>
                  <p className="text-xs text-muted">Sample receivables of {usd(agingTotal)}</p>
                  <ul className="mt-3 space-y-2">
                    {aging.map((a, i) => (
                      <li key={a.label}>
                        <div className="flex justify-between text-[13px]">
                          <span>{a.label}</span>
                          <span className="font-mono text-muted">{usd(a.amount)}</span>
                        </div>
                        <div className="mt-1 h-1 rounded-full bg-ink/10">
                          <div className="h-full rounded-full" style={{ width: `${(a.amount / agingTotal) * 100}%`, background: i === 0 ? chart.primary : "#102B29" }} />
                        </div>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <>
                  <p className="text-[13px] font-medium">Payment calendar</p>
                  <p className="text-xs text-muted">Next two sample weeks</p>
                  <ul className="mt-3 grid grid-cols-7 gap-1" aria-label="Sample payment calendar">
                    {calendar.map((c) => (
                      <li key={c.day} className={clsx("flex aspect-square flex-col items-center justify-center rounded border text-xs", c.kind ? "border-ink/25" : "border-ink/10 text-muted")}>
                        <span className="font-mono">{c.day}</span>
                        <span className="mt-0.5 flex h-1.5 gap-0.5" aria-hidden>
                          {(c.kind === "in" || c.kind === "both") && <span className="h-1.5 w-1.5 rounded-full" style={{ background: chart.primary }} />}
                          {(c.kind === "out" || c.kind === "both") && <span className="h-1.5 w-1.5 rounded-sm" style={{ background: chart.secondary }} />}
                        </span>
                        <span className="sr-only">
                          {c.kind === "in" && "payment expected"}
                          {c.kind === "out" && "bill due"}
                          {c.kind === "both" && "payment expected and bill due"}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3">
                    <Legend items={[{ label: "Payment expected", color: chart.primary }, { label: "Bill due", color: chart.secondary }]} />
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Dispute queue and the future referral capability */}
          {view === "ar" && (
            <div className="grid gap-px border-t border-ink/10 bg-ink/10 md:grid-cols-2">
              <div className="bg-ivory p-4 sm:p-5">
                <p className="text-[13px] font-medium">Dispute queue</p>
                {inReview.length === 0 ? (
                  <p className="mt-2 text-[13px] text-muted">Nothing waiting for your review.</p>
                ) : (
                  <ul className="mt-2 space-y-1.5">
                    {inReview.map((i) => (
                      <li key={i.id} className="rounded-md border border-[#B48A45]/60 bg-gold/15 px-3 py-2 text-[13px]">
                        <span className="font-medium">{i.id}</span> · {i.party} · {i.statuses[step]}
                        <span className="block text-xs text-muted">Reminders are paused until you decide.</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="bg-ivory p-4 sm:p-5">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="text-[13px] font-medium">Prepare a case file</p>
                  <span className="label-mono text-muted">Future capability</span>
                </div>
                <ul className="mt-2 space-y-1.5">
                  {packet.map((p) => (
                    <li key={p}>
                      <label className="flex items-center gap-2.5 text-[13px]">
                        <input
                          type="checkbox"
                          className="h-4 w-4 accent-forest"
                          checked={checked.includes(p)}
                          onChange={(e) => setChecked((c) => (e.target.checked ? [...c, p] : c.filter((x) => x !== p)))}
                        />
                        {p}
                      </label>
                    </li>
                  ))}
                </ul>
                <button type="button" onClick={() => setAsked((v) => !v)} aria-expanded={asked} className="mt-3 inline-flex min-h-[36px] items-center rounded-md border border-ink/25 px-3 text-xs font-medium hover:border-ink">
                  Request an independent legal referral
                </button>
                <div aria-live="polite">
                  {asked && (
                    <p className="mt-2 rounded-md bg-mint/40 p-2.5 text-xs leading-relaxed">
                      Preview only: nothing was sent. In the planned product this would share the {checked.length || "selected"} document{checked.length === 1 ? "" : "s"} with
                      an independent legal professional of your choosing. Dueora does not give legal advice or file claims.
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}
        </TabPanel>
      </PreviewFrame>
    </div>
  );
}
