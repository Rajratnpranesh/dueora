"use client";

import { motion } from "framer-motion";
import clsx from "clsx";
import { Pause, Play } from "lucide-react";
import { useState } from "react";
import { TabList, TabPanel } from "@/components/ui/Tabs";
import { usePlayback } from "@/lib/usePlayback";
import { spring } from "@/lib/motion";

const modes = [
  { id: "api", label: "Real-time API" },
  { id: "batch", label: "Scheduled batch" },
] as const;
type ModeId = (typeof modes)[number]["id"];

/** One account event, followed end to end. Illustrative payloads only. */
const steps: { name: string; owner: "yours" | "dueora"; api: string; batch: string }[] = [
  { name: "Source system", owner: "yours", api: "Balance changes on a sample account", batch: "Nightly export written at 02:00" },
  { name: "Integration gateway", owner: "dueora", api: "Webhook received within seconds", batch: "File collected over SFTP: 1,200 rows" },
  { name: "Validated account event", owner: "dueora", api: "Fields and balance checked", batch: "1,187 rows accepted, 13 quarantined" },
  { name: "Policy engine", owner: "dueora", api: "Eligibility, consent and timing checked", batch: "Each account checked against policy" },
  { name: "Authorized action", owner: "dueora", api: "Reminder approved for the preferred channel", batch: "Approved actions queued for permitted hours" },
  { name: "Payment or resolution", owner: "dueora", api: "Customer pays through the payment link", batch: "Payments, plans and disputes collected" },
  { name: "Reconciliation", owner: "dueora", api: "Payment matched to the account", batch: "Day's outcomes matched to accounts" },
  { name: "Source system update", owner: "yours", api: "Balance and status written back by API", batch: "Results file returned at 23:00" },
];

export function IntegrationVisualizer() {
  const [mode, setMode] = useState<ModeId>("api");
  const { ref, tick, setTick, playing, wanted, setWanted, reduced } = usePlayback(1500);
  const active = tick % steps.length;

  return (
    <div ref={ref} className="rounded-xl border border-ink/10 bg-white/50">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 px-4 py-3 sm:px-6">
        <TabList
          label="Integration method"
          tabs={modes}
          value={mode}
          onChange={(m) => {
            setMode(m);
            setTick(0);
          }}
          idBase="integration"
          variant="pill"
          className="-ml-1"
        />
        {!reduced && (
          <button
            type="button"
            onClick={() => setWanted((w) => !w)}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-ink/20 px-3 text-xs font-medium hover:border-ink"
            aria-label={wanted ? "Pause sequence" : "Play sequence"}
          >
            {wanted ? <Pause aria-hidden className="h-3 w-3" /> : <Play aria-hidden className="h-3 w-3" />}
            {wanted ? "Pause" : "Play"}
          </button>
        )}
      </div>

      <TabPanel idBase="integration" activeId={mode} className="p-4 sm:p-6">
        <ol className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => {
            const isActive = !reduced && i === active;
            const passed = reduced || i < active;
            return (
              <li key={s.name} className="relative">
                <button
                  type="button"
                  onClick={() => setTick(i)}
                  aria-current={isActive ? "step" : undefined}
                  className={clsx(
                    "relative flex h-full min-h-[104px] w-full flex-col rounded-md border p-3.5 text-left transition-colors duration-300",
                    s.owner === "yours" ? "border-ink/30 bg-ivory-dim" : "border-ink/15 bg-ivory",
                    isActive && "!border-transparent",
                  )}
                >
                  {isActive && (
                    <motion.span layoutId="integration-cursor" transition={spring.layout} className="absolute inset-0 rounded-md border-2 border-mint-deep bg-mint/25" aria-hidden />
                  )}
                  <span className="relative flex items-center justify-between gap-2">
                    <span className={clsx("label-mono", s.owner === "yours" ? "text-ink/70" : "text-mint-deep")}>
                      {s.owner === "yours" ? "Your system" : "Dueora"}
                    </span>
                    <span className={clsx("font-mono text-[11px]", passed || isActive ? "text-mint-deep" : "text-muted")}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </span>
                  <span className="relative mt-2 block text-[15px] font-medium leading-tight">{s.name}</span>
                  <span className="relative mt-1.5 block text-[13px] leading-snug text-muted">{s[mode]}</span>
                </button>
              </li>
            );
          })}
        </ol>
        <p className="mt-4 text-sm leading-relaxed text-muted">
          {mode === "api"
            ? "With an API, one event travels the whole loop in moments."
            : "With batch files, the same loop runs on a schedule for systems that have no modern API."}{" "}
          Either way, your system remains the authoritative record. Illustrative sequence: no connectors are
          implemented or verified yet.
        </p>
      </TabPanel>
    </div>
  );
}
