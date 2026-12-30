"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import clsx from "clsx";
import { useState } from "react";
import { Button, Section, SectionHeading, StatusTag } from "@/components/ui/primitives";
import { TabList, TabPanel } from "@/components/ui/Tabs";

type Step = { title: string; body: string; log: string };

const stepNames = [
  "Account ingestion",
  "Account validation",
  "Determine the next appropriate action",
  "Customer engagement",
  "Understand the customer's situation",
  "Resolve or escalate",
  "Record the outcome",
] as const;

const shared: Pick<Step, "body" | "log">[] = [
  {
    body: "A creditor or business connects an existing system or uploads a sample portfolio. Nothing is migrated; the source system stays the record of truth.",
    log: "Account received from source system",
  },
  {
    body: "Dueora validates account information, communication permissions and program eligibility before any outreach is considered.",
    log: "Account details, permissions and eligibility validated",
  },
];

const journeys = {
  full: {
    label: "Pays in full",
    summary: "Customer pays in full",
    outcome: "Payment completed and reconciled",
    steps: [
      ...shared,
      {
        body: "The orchestration engine reviews approved rules, account history and customer preferences. A reminder by the customer's preferred channel is the appropriate next step.",
        log: "Next action selected: reminder by preferred channel",
      },
      {
        body: "The customer receives a clear, respectful SMS with the balance, the creditor's name and a link to their secure options.",
        log: "SMS sent within permitted contact window",
      },
      {
        body: "The customer confirms the balance looks right and asks whether they can pay it all today.",
        log: "Customer confirmed balance; intends to pay in full",
      },
      {
        body: "The workflow directs the customer to a payment interface. The customer authorizes the payment themselves.",
        log: "Customer directed to payment interface; payment authorized",
      },
      {
        body: "The payment confirmation and every communication event are reconciled and synchronized back to the authoritative source system.",
        log: "Payment reconciled; source system updated; account closed to outreach",
      },
    ],
  },
  plan: {
    label: "Needs flexibility",
    summary: "Customer requests a flexible repayment arrangement",
    outcome: "Repayment arrangement created within approved terms",
    steps: [
      ...shared,
      {
        body: "The engine sees two earlier reminders without a reply and a stated preference for evening calls. A voice conversation is the appropriate next step.",
        log: "Next action selected: voice call in preferred window",
      },
      {
        body: "The AI voice assistant calls in the customer's preferred window, identifies itself, and explains why it is calling in plain language.",
        log: "Voice call connected; identity verified",
      },
      {
        body: "The customer wants to pay but cannot manage the full amount at once, and asks what else is possible.",
        log: "Customer asked about paying over time",
      },
      {
        body: "The repayment option engine presents only the arrangements the creditor has approved for this account. The customer chooses one that fits their budget.",
        log: "Approved options presented; 6-payment arrangement selected",
      },
      {
        body: "The arrangement, the schedule and the conversation record are synchronized back to the source system. Reminders follow the customer's preferences.",
        log: "Arrangement recorded; schedule synced to source system",
      },
    ],
  },
  dispute: {
    label: "Disputes or needs help",
    summary: "Customer disputes the balance or requests hardship assistance",
    outcome: "Routed to human review; standard outreach paused",
    steps: [
      ...shared,
      {
        body: "The engine reviews approved rules and account history. An email with a link to the customer portal is the appropriate next step.",
        log: "Next action selected: email with portal link",
      },
      {
        body: "The customer receives an email explaining the account and how to respond, ask a question or raise a concern.",
        log: "Email delivered",
      },
      {
        body: "The customer replies that they don't recognize part of the balance, and that they recently lost their job.",
        log: "Dispute and hardship signals identified",
      },
      {
        body: "Automation stops. The account is routed to a person, the standard workflow is paused where required, and the customer is told what happens next. No one is promised a specific result.",
        log: "Standard workflow paused; routed to human review",
      },
      {
        body: "The dispute, the hardship request and the pause are recorded and synchronized back to the source system, with an optional referral to independent assistance resources.",
        log: "Dispute and assistance request recorded; source system updated",
      },
    ],
  },
} as const;

type JourneyId = keyof typeof journeys;
const journeyTabs = (Object.keys(journeys) as JourneyId[]).map((id) => ({
  id,
  label: journeys[id].label,
}));

export function Journey({ id = "how-it-works" }: { id?: string }) {
  const [journeyId, setJourneyId] = useState<JourneyId>("full");
  const [step, setStep] = useState(0);
  const journey = journeys[journeyId];
  const current = journey.steps[step];
  const last = step === stepNames.length - 1;

  const selectJourney = (j: JourneyId) => {
    setJourneyId(j);
    setStep(0);
  };

  return (
    <Section id={id} labelledBy={`${id}-title`}>
      <SectionHeading
        id={`${id}-title`}
        title="From an outstanding balance to a meaningful resolution."
        lead="Pick a journey and step through it. The first steps are the same for everyone; what happens next depends on the customer."
      />

      <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
        <TabList
          label="Customer journeys"
          tabs={journeyTabs}
          value={journeyId}
          onChange={selectJourney}
          idBase="journey"
          variant="pill"
          className="-ml-1"
        />
        <StatusTag status="illustrative">Illustrative walkthrough · fictional account</StatusTag>
      </div>

      <TabPanel idBase="journey" activeId={journeyId} className="mt-8">
        <p className="text-lg font-medium">{journey.summary}</p>
        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.4fr)]">
          <ol aria-label="Journey steps" className="no-scrollbar relative flex gap-2 overflow-x-auto lg:block lg:space-y-1">
            {stepNames.map((name, i) => {
              const state = i === step ? "current" : i < step ? "done" : "todo";
              return (
                <li key={name} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => setStep(i)}
                    aria-current={state === "current" ? "step" : undefined}
                    className={clsx(
                      "flex w-full items-center gap-3 rounded-md border px-3 py-2.5 text-left text-[15px] transition-colors",
                      state === "current"
                        ? "border-forest bg-forest text-ivory"
                        : "border-transparent hover:border-ink/20",
                      state === "todo" && "text-muted",
                    )}
                  >
                    <span
                      aria-hidden
                      className={clsx(
                        "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border font-mono text-[11px]",
                        state === "current" && "border-mint text-mint",
                        state === "done" && "border-mint-deep bg-mint-deep text-ivory",
                        state === "todo" && "border-ink/25",
                      )}
                    >
                      {state === "done" ? <Check className="h-3.5 w-3.5" /> : i + 1}
                    </span>
                    <span className="whitespace-nowrap lg:whitespace-normal">
                      <span className="sr-only">Step {i + 1}: </span>
                      {name}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          <div className="overflow-hidden rounded-lg border border-ink/10 bg-white/60">
            <div className="grid md:grid-cols-[1.15fr_1fr]">
              <div className="p-6 sm:p-8" aria-live="polite">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={`${journeyId}-${step}`}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <p className="label-mono text-mint-deep">
                      Step {step + 1} of {stepNames.length}
                    </p>
                    <h3 className="mt-3 text-2xl font-semibold tracking-tight">{stepNames[step]}</h3>
                    <p className="mt-4 text-[15.5px] leading-relaxed text-ink/80">{current.body}</p>
                    {last && (
                      <p className="mt-6 flex items-start gap-2.5 rounded-md bg-mint/45 p-4 text-[15px] font-medium">
                        <Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-mint-deep" />
                        Outcome: {journey.outcome}
                      </p>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="border-t border-ink/10 bg-ivory p-6 md:border-l md:border-t-0">
                <p className="label-mono text-muted">Account record so far</p>
                <ol className="mt-4 space-y-3">
                  {journey.steps.slice(0, step + 1).map((s, i) => (
                    <motion.li
                      key={`${journeyId}-${i}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25 }}
                      className="flex gap-3 text-[13px] leading-snug"
                    >
                      <span
                        aria-hidden
                        className={clsx(
                          "mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full",
                          i === step ? "bg-mint-deep" : "bg-ink/25",
                        )}
                      />
                      <span className={i === step ? "text-ink" : "text-muted"}>{s.log}</span>
                    </motion.li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-ink/10 px-6 py-4 sm:px-8">
              <Button variant="secondary" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
                <ArrowLeft aria-hidden className="h-4 w-4" /> Back
              </Button>
              {last ? (
                <Button variant="secondary" onClick={() => setStep(0)}>
                  Start again
                </Button>
              ) : (
                <Button onClick={() => setStep((s) => s + 1)}>
                  Next step <ArrowRight aria-hidden className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </TabPanel>
    </Section>
  );
}
