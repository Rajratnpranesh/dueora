"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { Check, Globe, Mail, MessageCircle, MessageSquare, Phone, RotateCcw, UserRound } from "lucide-react";
import clsx from "clsx";
import { useEffect, useRef, useState } from "react";
import { Section, SectionHeading } from "@/components/ui/primitives";
import { TabList, TabPanel } from "@/components/ui/Tabs";
import {
  channels,
  scenarios,
  stageAfterTurns,
  stageLabels,
  type ChannelId,
  type Scenario,
  type Turn,
} from "@/content/studio";
import { duration, ease } from "@/lib/motion";

const icons = { voice: Phone, sms: MessageSquare, email: Mail, chat: MessageCircle, portal: Globe };
const TURN_MS = 2100;

const bars = [0.35, 0.7, 1, 0.55, 0.85, 0.4, 0.95, 0.6, 0.3, 0.75, 1, 0.5, 0.8, 0.45, 0.9, 0.35, 0.65, 1, 0.5, 0.7, 0.4, 0.85, 0.55, 0.3];

function Waveform({ speaking, who }: { speaking: boolean; who: Turn["who"] }) {
  return (
    <div className="flex h-9 items-center gap-[3px]" aria-hidden>
      {bars.map((h, i) => (
        <span
          key={i}
          className={clsx("w-[3px] origin-center rounded-full", who === "assistant" ? "bg-mint-deep" : "bg-forest", speaking && "wave-bar")}
          style={{ height: `${h * 100}%`, animationDelay: `${(i % 7) * -0.13}s`, transform: speaking ? undefined : "scaleY(0.25)" }}
        />
      ))}
    </div>
  );
}

function Conversation({ turns, channel, speaking }: { turns: Turn[]; channel: (typeof channels)[number]; speaking: boolean }) {
  const last = turns[turns.length - 1];
  const fill = (t: string) => t.replace("{channel}", channel.noun);
  const enter = { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, transition: { duration: duration.component, ease: ease.out } };

  if (channel.style === "voice") {
    return (
      <div>
        <div className="flex items-center gap-4 border-b border-ink/10 pb-4">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest text-mint">
            <Phone aria-hidden className="h-4 w-4" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium">
              {speaking && last ? (last.who === "assistant" ? "Dueora assistant speaking" : "Customer speaking") : "Call transcript"}
            </p>
            <Waveform speaking={speaking} who={last?.who ?? "assistant"} />
          </div>
        </div>
        <p className="mt-2 text-xs text-muted">Scripted demonstration with a simulated waveform. This is not a live AI call.</p>
        <ol className="mt-4 space-y-4">
          {turns.map((t, i) => (
            <motion.li key={i} {...enter} className="text-[15px] leading-relaxed">
              <span className={clsx("label-mono block", t.who === "assistant" ? "text-mint-deep" : "text-muted")}>
                {t.who === "assistant" ? "Dueora assistant" : "Customer"}
              </span>
              “{fill(t.text)}”
            </motion.li>
          ))}
        </ol>
      </div>
    );
  }

  if (channel.style === "thread") {
    const portal = channel.id === "portal";
    return (
      <ol className="space-y-3">
        {turns.map((t, i) => (
          <motion.li key={i} {...enter} className={clsx("rounded-md border bg-white p-4 text-[15px] leading-relaxed", t.who === "assistant" ? "border-mint-deep/35" : "border-ink/10")}>
            <span className="mb-1.5 block text-xs text-muted">
              {portal
                ? t.who === "assistant" ? "Shown in the portal" : "Jordan wrote"
                : t.who === "assistant" ? "From: Dueora assistant, on behalf of Sample Lending Co." : "From: Jordan (fictional customer)"}
            </span>
            {fill(t.text)}
          </motion.li>
        ))}
      </ol>
    );
  }

  return (
    <ol className="space-y-3">
      {turns.map((t, i) => {
        const mine = t.who === "customer";
        return (
          <motion.li key={i} {...enter} className={mine ? "flex justify-end" : "flex justify-start"}>
            <p className={clsx("max-w-[86%] rounded-lg px-4 py-3 text-[15px] leading-relaxed", mine ? "bg-forest text-ivory" : "border border-ink/10 bg-white")}>
              <span className="sr-only">{mine ? "Customer: " : "Dueora assistant: "}</span>
              {fill(t.text)}
            </p>
          </motion.li>
        );
      })}
    </ol>
  );
}

export function OmnichannelStudio() {
  const ref = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-20% 0px" });
  const reduced = useReducedMotion();
  const [scenarioId, setScenarioId] = useState<Scenario["id"]>("plan");
  const [channelId, setChannelId] = useState<ChannelId>("sms");
  const [shown, setShown] = useState(0);
  const [carried, setCarried] = useState(false);

  const scenario = scenarios.find((s) => s.id === scenarioId)!;
  const channel = channels.find((c) => c.id === channelId)!;
  const total = scenario.turns.length;
  const done = shown >= total;

  // Play the script one turn at a time while the studio is on screen.
  useEffect(() => {
    if (reduced) return setShown(total);
    if (!inView || done) return;
    const id = window.setTimeout(() => setShown((s) => s + 1), shown === 0 ? 500 : TURN_MS);
    return () => window.clearTimeout(id);
  }, [inView, shown, done, total, reduced]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: reduced ? "auto" : "smooth" });
  }, [shown, channelId, reduced]);

  const pickScenario = (id: Scenario["id"]) => {
    setScenarioId(id);
    setShown(reduced ? scenarios.find((s) => s.id === id)!.turns.length : 0);
    setCarried(false);
  };
  const pickChannel = (id: ChannelId) => {
    setChannelId(id);
    setCarried(shown > 0);
  };

  const channelTabs = channels.map((c) => {
    const Icon = icons[c.id];
    return { id: c.id, label: (<span className="inline-flex items-center gap-2"><Icon aria-hidden className="h-4 w-4" />{c.label}</span>) };
  });

  return (
    <Section id="omnichannel" labelledBy="omni-title" tone="dim">
      <SectionHeading
        id="omni-title"
        title={<>One conversation. <br className="hidden sm:block" />Across every channel.</>}
        lead="Choose a situation, then switch channels mid-conversation. The context follows the customer, and the same rules apply everywhere."
      />

      <div ref={ref} className="mt-10">
        <fieldset>
          <legend className="label-mono text-muted">Customer situation</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {scenarios.map((s) => (
              <button
                key={s.id}
                type="button"
                aria-pressed={s.id === scenarioId}
                onClick={() => pickScenario(s.id)}
                className={clsx(
                  "min-h-[44px] rounded-md border px-4 text-sm font-medium transition-colors",
                  s.id === scenarioId ? "border-forest bg-forest text-ivory" : "border-ink/15 text-ink/75 hover:border-ink/40 hover:text-ink",
                )}
              >
                {s.label}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.25fr_1fr]">
          <div className="flex min-w-0 flex-col overflow-hidden rounded-lg border border-ink/10 bg-ivory">
            <div className="border-b border-ink/10 px-4 pt-4 sm:px-6">
              <TabList label="Channels" tabs={channelTabs} value={channelId} onChange={pickChannel} idBase="omni" className="!border-b-0" />
            </div>
            <TabPanel idBase="omni" activeId={channelId} className="flex-1">
              <div ref={scrollRef} className="h-[380px] overflow-y-auto p-5 sm:p-7">
                <AnimatePresence initial={false}>
                  {carried && (
                    <motion.p
                      key={channelId}
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="mb-4 inline-flex items-center gap-2 rounded-full bg-mint/60 px-3 py-1 text-xs font-medium"
                    >
                      <Check aria-hidden className="h-3.5 w-3.5 text-mint-deep" />
                      Conversation and account context carried over to {channel.label}
                    </motion.p>
                  )}
                </AnimatePresence>
                <Conversation turns={scenario.turns.slice(0, shown)} channel={channel} speaking={!done && shown > 0} />
              </div>
            </TabPanel>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink/10 px-5 py-3 sm:px-7">
              <p className="label-mono flex items-center gap-2 text-muted">
                <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-gold" />
                Scripted simulation · fictional customer
              </p>
              <button
                type="button"
                onClick={() => setShown(0)}
                disabled={!!reduced}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded text-sm text-muted hover:text-ink disabled:hidden"
              >
                <RotateCcw aria-hidden className="h-3.5 w-3.5" /> Replay
              </button>
            </div>
          </div>

          <div className="on-forest rounded-lg bg-forest p-6 text-ivory sm:p-8">
            <p className="label-mono text-mint">Account timeline · shared by every channel</p>
            <p className="mt-2 text-sm text-ivory/60">{scenario.summary}</p>
            <ol className="mt-6" aria-live="polite">
              {stageLabels.map((label, i) => {
                const reached = shown >= stageAfterTurns[i];
                const isLast = i === stageLabels.length - 1;
                const human = scenario.escalated && i === 4;
                return (
                  <li key={label} className="relative flex gap-4 pb-5 last:pb-0">
                    {!isLast && <span aria-hidden className={clsx("absolute left-[9px] top-5 h-full w-px transition-colors duration-500", reached ? "bg-mint/60" : "bg-ivory/15")} />}
                    <span
                      aria-hidden
                      className={clsx(
                        "relative mt-0.5 flex h-[19px] w-[19px] shrink-0 items-center justify-center rounded-full border transition-colors duration-500",
                        reached ? (human ? "border-gold bg-gold text-forest" : "border-mint bg-mint text-forest") : "border-ivory/30 bg-forest",
                      )}
                    >
                      {reached && (human ? <UserRound className="h-3 w-3" /> : <Check className="h-3 w-3" />)}
                    </span>
                    <div className="min-w-0">
                      <p className={clsx("text-[15px] font-medium leading-snug transition-colors duration-500", reached ? "text-ivory" : "text-ivory/60")}>
                        {label}
                        <span className="sr-only">{reached ? " (complete)" : " (pending)"}</span>
                      </p>
                      <AnimatePresence initial={false}>
                        {reached && (
                          <motion.p
                            key={`${scenarioId}-${i}`}
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: duration.component, delay: (i % 2) * 0.25 }}
                            className="mt-0.5 text-[13.5px] leading-snug text-ivory/65"
                          >
                            {scenario.stages[i].replace("{channel}", channel.noun)}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  </li>
                );
              })}
            </ol>
            <p className="mt-6 border-t border-ivory/15 pt-5 text-sm leading-relaxed text-ivory/60">
              Not every customer qualifies for a payment plan, a balance reduction or a hardship program.
              The assistant explains what is available for the account and never promises an outcome it
              cannot confirm.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
