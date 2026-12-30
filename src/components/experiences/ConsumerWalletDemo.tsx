"use client";

import { AnimatePresence, motion } from "framer-motion";
import { LifeBuoy } from "lucide-react";
import clsx from "clsx";
import { useState } from "react";
import { TabList, TabPanel } from "@/components/ui/Tabs";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { duration, ease, spring } from "@/lib/motion";

/** Fictional balance and arrangements. Amounts are derived, never random. */
const BALANCE = 680;
const MONTHS = ["Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb"];
const plans = [4, 8, 12].map((n) => {
  const payment = Math.floor((BALANCE / n) * 100) / 100;
  const finalPayment = Math.round((BALANCE - payment * (n - 1)) * 100) / 100;
  return { n, payment, finalPayment, ends: MONTHS[n - 1] };
});

const money = (n: number) => `$${n.toFixed(2)}`;

const tabs = [
  { id: "plan", label: "Plan" },
  { id: "accounts", label: "Accounts" },
  { id: "support", label: "Support" },
] as const;
type TabId = (typeof tabs)[number]["id"];

const obligations = [
  { name: "Sample Lending Co.", kind: "Personal loan", amount: "$680.00", state: "On a plan" },
  { name: "Sample Utility", kind: "Household bill", amount: "$142.10", state: "Due Apr 2" },
];
const history = [
  { date: "Feb 15", amount: "$60.00" },
  { date: "Jan 15", amount: "$60.00" },
  { date: "Dec 15", amount: "$60.00" },
];
const resources = ["Independent financial counseling", "Legal-aid organizations", "Job-search and skills resources"];

function Switch({ label, on, onChange }: { label: string; on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button type="button" role="switch" aria-checked={on} onClick={() => onChange(!on)} className="flex w-full items-center justify-between gap-3 py-2 text-[13px]">
      {label}
      <span className={clsx("flex h-5 w-9 items-center rounded-full p-0.5 transition-colors", on ? "bg-mint-deep" : "bg-ink/20")}>
        <motion.span layout transition={spring.layout} className={clsx("h-4 w-4 rounded-full bg-white", on && "ml-auto")} />
      </span>
    </button>
  );
}

export function ConsumerWalletDemo() {
  const [tab, setTab] = useState<TabId>("plan");
  const [planIndex, setPlanIndex] = useState(1);
  const [asked, setAsked] = useState(false);
  const [prefs, setPrefs] = useState({ text: true, email: true, calls: false });
  const plan = plans[planIndex];

  return (
    <div className="mx-auto w-full max-w-[340px]">
      <div className="rounded-[2.2rem] bg-forest-deep p-2.5 shadow-[0_40px_70px_-34px_rgba(16,43,41,0.7)]">
        <div className="overflow-hidden rounded-[1.45rem] bg-ivory text-ink">
          <div className="flex items-center justify-between px-5 pb-1 pt-4">
            <p className="text-[13px] font-medium">Wallet</p>
            <p className="label-mono flex items-center gap-1.5 !text-[9.5px] text-muted">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-gold" />
              Sample data
            </p>
          </div>
          <div className="px-5">
            <TabList label="Wallet sections" tabs={tabs} value={tab} onChange={setTab} idBase="wallet" className="gap-5" />
          </div>

          <TabPanel idBase="wallet" activeId={tab} className="h-[468px] overflow-y-auto px-5 pb-5 pt-4">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={tab} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: duration.component * 0.6, ease: ease.out }}>
                {tab === "plan" && (
                  <>
                    <p className="text-xs text-muted">Sample balance · Sample Lending Co.</p>
                    <p className="text-[1.7rem] font-semibold leading-tight tracking-tight">{money(BALANCE)}</p>

                    <fieldset className="mt-4">
                      <legend className="text-xs font-medium text-muted">Choose a pace that works for you</legend>
                      <div className="mt-2 grid grid-cols-3 gap-1.5">
                        {plans.map((p, i) => (
                          <label
                            key={p.n}
                            className={clsx(
                              "cursor-pointer rounded-md border px-1 py-2 text-center text-[13px] transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-mint-deep",
                              i === planIndex ? "border-forest bg-forest text-ivory" : "border-ink/15 hover:border-ink/40",
                            )}
                          >
                            <input type="radio" name="wallet-plan" className="sr-only" checked={i === planIndex} onChange={() => setPlanIndex(i)} />
                            <span className="block font-medium">{p.n} months</span>
                            <span className="block font-mono text-[11px] opacity-75">{money(p.payment)}</span>
                          </label>
                        ))}
                      </div>
                    </fieldset>

                    <dl className="mt-4 grid grid-cols-2 gap-2 text-[13px]">
                      <div className="rounded-md border border-ink/10 p-2.5">
                        <dt className="text-xs text-muted">Each month</dt>
                        <dd className="mt-0.5 font-mono">
                          <AnimatedNumber value={plan.payment} format={money} />
                        </dd>
                      </div>
                      <div className="rounded-md border border-ink/10 p-2.5">
                        <dt className="text-xs text-muted">Final payment</dt>
                        <dd className="mt-0.5 font-mono" aria-live="polite">
                          {money(plan.finalPayment)} · {plan.ends}
                        </dd>
                      </div>
                    </dl>

                    <p className="mt-4 text-xs font-medium text-muted">Balance after each payment</p>
                    <div className="mt-2 flex h-16 items-end gap-1" role="img" aria-label={`Sample balance falls from ${money(BALANCE)} to zero over ${plan.n} monthly payments, finishing in ${plan.ends}`}>
                      {MONTHS.map((m, i) => {
                        const remaining = i < plan.n ? Math.max(0, BALANCE - plan.payment * (i + 1)) : 0;
                        const active = i < plan.n;
                        return (
                          <div key={m} className="flex h-full flex-1 items-end rounded-sm bg-ink/[0.06]">
                            <motion.div
                              className={clsx("w-full origin-bottom rounded-sm", active ? "bg-mint-deep" : "bg-transparent")}
                              style={{ height: "100%" }}
                              initial={false}
                              animate={{ scaleY: Math.max(remaining / BALANCE, active ? 0.04 : 0) }}
                              transition={{ ...spring.layout, delay: i * 0.02 }}
                            />
                          </div>
                        );
                      })}
                    </div>
                    <ol className="mt-1.5 flex gap-1" aria-label="Payment calendar">
                      {MONTHS.map((m, i) => (
                        <li key={m} className={clsx("flex-1 text-center font-mono text-[8.5px] transition-colors duration-300", i < plan.n ? "text-ink" : "text-ink/55")}>
                          {m[0]}
                          <span className={clsx("mx-auto mt-0.5 block h-1 w-1 rounded-full transition-colors duration-300", i < plan.n ? "bg-mint-deep" : "bg-ink/15")} />
                          <span className="sr-only">{i < plan.n ? `${m}: payment` : `${m}: none`}</span>
                        </li>
                      ))}
                    </ol>
                    <p className="mt-3 text-xs leading-relaxed text-muted">
                      Options shown are fictional. Real options would be the ones a creditor has approved
                      for the account, and not everyone qualifies for every option.
                    </p>
                  </>
                )}

                {tab === "accounts" && (
                  <>
                    <p className="text-xs font-medium text-muted">Connected obligations</p>
                    <ul className="mt-2 space-y-2">
                      {obligations.map((o) => (
                        <li key={o.name} className="flex items-center justify-between rounded-md border border-ink/10 p-3 text-[13px]">
                          <span>
                            <span className="block font-medium">{o.name}</span>
                            <span className="block text-xs text-muted">{o.kind}</span>
                          </span>
                          <span className="text-right">
                            <span className="block font-mono">{o.amount}</span>
                            <span className="block text-xs text-mint-deep">{o.state}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-5 text-xs font-medium text-muted">Payment history</p>
                    <ul className="mt-1 divide-y divide-ink/10">
                      {history.map((h) => (
                        <li key={h.date} className="flex items-center justify-between py-2.5 text-[13px]">
                          <span>{h.date} · Sample Lending Co.</span>
                          <span className="font-mono">{h.amount}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-3 text-xs leading-relaxed text-muted">
                      In the planned product, obligations appear only after they are connected and verified.
                    </p>
                  </>
                )}

                {tab === "support" && (
                  <>
                    <button
                      type="button"
                      onClick={() => setAsked((v) => !v)}
                      aria-expanded={asked}
                      className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md border border-ink/25 text-sm font-medium hover:border-ink"
                    >
                      <LifeBuoy aria-hidden className="h-4 w-4" />
                      Something changed? Ask for help
                    </button>
                    <div aria-live="polite">
                      {asked && (
                        <p className="mt-2 rounded-md bg-mint/40 p-3 text-xs leading-relaxed">
                          In the planned product, this would open an assistance request reviewed by a person.
                          This is a preview only: nothing was submitted and no information was collected.
                        </p>
                      )}
                    </div>

                    <p className="mt-5 text-xs font-medium text-muted">How you&apos;d like to hear from us</p>
                    <div className="divide-y divide-ink/10">
                      <Switch label="Text messages" on={prefs.text} onChange={(v) => setPrefs((p) => ({ ...p, text: v }))} />
                      <Switch label="Email" on={prefs.email} onChange={(v) => setPrefs((p) => ({ ...p, email: v }))} />
                      <Switch label="Phone calls" on={prefs.calls} onChange={(v) => setPrefs((p) => ({ ...p, calls: v }))} />
                    </div>

                    <p className="mt-5 text-xs font-medium text-muted">Independent support · planned, always optional</p>
                    <ul className="mt-1 divide-y divide-ink/10 text-[13px]">
                      {resources.map((r) => (
                        <li key={r} className="py-2.5">
                          {r}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </TabPanel>
        </div>
      </div>
    </div>
  );
}
