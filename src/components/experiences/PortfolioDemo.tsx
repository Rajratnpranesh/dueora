"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import clsx from "clsx";
import { ChartTable, PreviewFrame, axisTick, chart, tooltipStyle } from "@/components/ui/chart";
import { usePlayback } from "@/lib/usePlayback";
import { duration, ease } from "@/lib/motion";

/** Synthetic sample portfolio. Nothing here is a Dueora result. */
const stats = [
  { label: "Outstanding portfolio balance", value: "$4.82M" },
  { label: "Settled recoveries · 30 days", value: "$612,400" },
  { label: "Active repayment arrangements", value: "318" },
  { label: "Awaiting human review", value: "12" },
];

const trend = [38, 44, 41, 52, 57, 55, 63, 68, 66, 74, 79, 83].map((resolved, i) => ({ week: `W${i + 1}`, resolved }));

const statuses = [
  { label: "On a repayment plan", value: 38 },
  { label: "Engaged", value: 27 },
  { label: "Awaiting response", value: 21 },
  { label: "In human review", value: 9 },
  { label: "Disputed", value: 5 },
];

type Row = { account: string; channel: string; text: string; state: "progress" | "done" | "review" };

/** Account activity, in the order it enters the feed. */
const feed: Row[] = [
  { account: "1042", channel: "Voice", text: "Balance explained; arrangement options reviewed", state: "progress" },
  { account: "2216", channel: "SMS", text: "Customer confirmed preferred contact window", state: "progress" },
  { account: "0931", channel: "Portal", text: "Dispute submitted; outreach paused for review", state: "review" },
  { account: "1877", channel: "Email", text: "Payment received and reconciled", state: "done" },
  { account: "1042", channel: "Voice", text: "6-payment arrangement accepted within approved terms", state: "done" },
  { account: "3310", channel: "Chat", text: "Hardship indicated; routed to a person", state: "review" },
  { account: "2740", channel: "SMS", text: "Reminder sent inside permitted window", state: "progress" },
  { account: "2216", channel: "Portal", text: "Payment scheduled for the 15th", state: "done" },
];

const dot = { progress: "bg-ink/35", done: "bg-mint-deep", review: "bg-gold" };

export function PortfolioDemo() {
  const { ref, tick, reduced } = usePlayback(2400);
  const rows = [0, 1, 2, 3].map((back) => {
    const k = tick - back;
    return { key: k, row: feed[((k % feed.length) + feed.length) % feed.length] };
  });
  const exceptions = feed.filter((f) => f.state === "review");

  return (
    <div ref={ref}>
      <PreviewFrame title="Recover · Sample portfolio">
        <dl className="grid grid-cols-2 gap-px border-b border-ink/10 bg-ink/10 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-ivory p-4">
              <dt className="text-xs leading-tight text-muted">{s.label}</dt>
              <dd className="mt-1.5 font-display text-2xl font-bold tabular-nums tracking-tight sm:text-[1.7rem]">{s.value}</dd>
            </div>
          ))}
        </dl>

        <div className="grid gap-px bg-ink/10 md:grid-cols-[1.35fr_1fr]">
          <div className="bg-ivory p-4 sm:p-5">
            <p className="text-[13px] font-semibold">Account activity</p>
            <p className="text-xs text-muted">{reduced ? "Recent sample events" : "Sample events arriving across channels"}</p>
            <ol className="mt-3 min-h-[212px]">
              <AnimatePresence initial={false} mode="popLayout">
                {rows.map(({ key, row }, i) => (
                  <motion.li
                    key={key}
                    layout
                    initial={{ opacity: 0, y: -14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: duration.component, ease: ease.out }}
                    className="flex items-start gap-3 border-b border-ink/10 py-2.5 text-[13px] last:border-0"
                  >
                    <span aria-hidden className={clsx("mt-1.5 h-2 w-2 shrink-0 rounded-full", dot[row.state])} />
                    <span className="label-mono w-12 shrink-0 pt-0.5 text-mint-deep">{row.channel}</span>
                    <span className="flex-1 leading-snug">
                      {row.text}
                      <span className="block text-xs text-muted">Sample account {row.account}</span>
                    </span>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ol>
          </div>

          <div className="bg-ivory p-4 sm:p-5">
            <p className="text-[13px] font-semibold">Exceptions for human review</p>
            <p className="text-xs text-muted">Automation stops; a person decides</p>
            <ul className="mt-3 space-y-2">
              {exceptions.map((e) => (
                <li key={e.account} className="rounded-md border border-[#B48A45]/50 bg-gold/15 px-3 py-2 text-[13px] leading-snug">
                  <span className="font-semibold">Sample account {e.account}</span>
                  <span className="block text-ink/75">{e.text}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[13px] font-semibold">Account status</p>
            <ul className="mt-2 space-y-2">
              {statuses.map((s) => (
                <li key={s.label}>
                  <div className="flex justify-between text-[12.5px]">
                    <span>{s.label}</span>
                    <span className="font-mono text-muted">{s.value}%</span>
                  </div>
                  <div className="mt-1 h-1 rounded-full bg-ink/10">
                    <div className="h-full rounded-full bg-forest" style={{ width: `${s.value}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-ink/10 p-4 sm:p-5">
          <p className="text-[13px] font-semibold">Accounts resolved per week</p>
          <p className="text-xs text-muted">Synthetic sample, 12 weeks</p>
          <div className="mt-3 h-32" role="img" aria-label="Area chart of sample accounts resolved per week, rising from 38 in week 1 to 83 in week 12">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trend} margin={{ top: 6, right: 6, left: -22, bottom: 0 }}>
                <defs>
                  <linearGradient id="portfolioFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={chart.primary} stopOpacity={0.22} />
                    <stop offset="100%" stopColor={chart.primary} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke={chart.grid} vertical={false} />
                <XAxis dataKey="week" tick={axisTick} tickLine={false} axisLine={false} interval={2} />
                <YAxis tick={axisTick} tickLine={false} axisLine={false} width={48} />
                <Tooltip {...tooltipStyle} cursor={{ stroke: chart.axis, strokeWidth: 1 }} formatter={(v) => [`${v} accounts`, "Resolved"]} />
                <Area type="monotone" dataKey="resolved" stroke={chart.primary} strokeWidth={2} fill="url(#portfolioFill)" activeDot={{ r: 4, stroke: chart.surface, strokeWidth: 2 }} isAnimationActive={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <ChartTable caption="Sample accounts resolved per week" head={["Week", "Resolved"]} rows={trend.map((t) => [t.week, t.resolved])} />
        </div>
      </PreviewFrame>
    </div>
  );
}
