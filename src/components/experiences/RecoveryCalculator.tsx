"use client";

import { useId, useMemo, useState, type CSSProperties } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { RotateCcw } from "lucide-react";
import clsx from "clsx";
import { Section, SectionHeading } from "@/components/ui/primitives";
import { ChartTable, Legend, axisTick, chart, tooltipStyle } from "@/components/ui/chart";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import {
  computeRoi,
  roiDefaults,
  roiLimits,
  usd,
  usdCompact,
  type RoiInputs,
} from "@/lib/roi";

type Key = keyof RoiInputs;

const fields: { key: Key; label: string; unit: "$" | "%"; help: string; sliderMax?: number }[] = [
  {
    key: "monthlyCollections",
    label: "Current monthly collections",
    unit: "$",
    help: "Across your whole portfolio today.",
    sliderMax: 10_000_000,
  },
  {
    key: "assignedShare",
    label: "Share of portfolio assigned to Dueora",
    unit: "%",
    help: "A pilot usually starts with a portion.",
  },
  {
    key: "improvement",
    label: "Estimated improvement in recoveries",
    unit: "%",
    help: "Your own assumption. Dueora has no verified results to offer here yet.",
  },
  {
    key: "currentFee",
    label: "Current collection or servicing fee",
    unit: "%",
    help: "As a share of recovered dollars.",
  },
  {
    key: "proposedFee",
    label: "Proposed servicing fee",
    unit: "%",
    help: "Illustrative. Actual terms are negotiated per engagement.",
  },
];

const format = (key: Key, v: number) => (key === "monthlyCollections" ? String(Math.round(v)) : String(v));

function parse(raw: string) {
  const cleaned = raw.replace(/[$,%\s]/g, "").replace(/,/g, "");
  if (cleaned === "" || !/^-?\d*\.?\d*$/.test(cleaned)) return NaN;
  return Number(cleaned);
}

const presets = [
  { id: "conservative", label: "Conservative", improvement: 5 },
  { id: "base", label: "Base", improvement: 15 },
  { id: "upside", label: "Upside", improvement: 25 },
] as const;

export function RecoveryCalculator() {
  const uid = useId();
  const [values, setValues] = useState<RoiInputs>(roiDefaults);
  const [drafts, setDrafts] = useState<Record<Key, string>>(
    () => Object.fromEntries(fields.map((f) => [f.key, format(f.key, roiDefaults[f.key])])) as Record<Key, string>,
  );
  const [errors, setErrors] = useState<Partial<Record<Key, string>>>({});

  const setFromText = (key: Key, raw: string) => {
    setDrafts((d) => ({ ...d, [key]: raw }));
    const n = parse(raw);
    const { min, max } = roiLimits[key];
    const money = key === "monthlyCollections";
    if (Number.isNaN(n)) {
      setErrors((e) => ({ ...e, [key]: "Enter a number." }));
      return;
    }
    if (n < min || n > max) {
      setErrors((e) => ({
        ...e,
        [key]: money
          ? `Enter an amount between ${usd(min)} and ${usd(max)}.`
          : `Enter a value between ${min}% and ${max}%.`,
      }));
      return;
    }
    setErrors((e) => ({ ...e, [key]: undefined }));
    setValues((v) => ({ ...v, [key]: n }));
  };

  const setFromSlider = (key: Key, n: number) => {
    setValues((v) => ({ ...v, [key]: n }));
    setDrafts((d) => ({ ...d, [key]: format(key, n) }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const reset = () => {
    setValues(roiDefaults);
    setDrafts(Object.fromEntries(fields.map((f) => [f.key, format(f.key, roiDefaults[f.key])])) as Record<Key, string>);
    setErrors({});
  };

  const r = useMemo(() => computeRoi(values), [values]);
  const hasErrors = Object.values(errors).some(Boolean);
  const negative = r.incrementalNet < 0;

  const chartData = [
    { name: "Current", net: r.currentNet, fees: r.currentFees },
    { name: "Projected", net: r.projectedNet, fees: r.proposedFees },
  ];

  const rows: [string, number, string?][] = [
    ["Baseline gross collections (assigned accounts)", r.baseline],
    ["Projected gross collections", r.projectedGross],
    ["Incremental recovery", r.incrementalGross],
    ["Current servicing cost", r.currentFees],
    ["Current net collections", r.currentNet],
    ["Illustrative Dueora servicing cost", r.proposedFees],
    ["Projected net collections", r.projectedNet],
  ];

  return (
    <Section id="calculator" labelledBy="calculator-title">
      <SectionHeading
        id="calculator-title"
        kicker="Hypothetical scenario · not company results"
        title={<>Better recovery. <br className="hidden sm:block" />Measurable outcomes.</>}
        lead="Set the assumptions and watch the comparison update. Every figure is calculated from your inputs: the arithmetic is exact, and the assumptions are yours."
      />

      <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-ink/10 bg-ink/10 lg:grid-cols-[1fr_1.1fr]">
        {/* Inputs */}
        <form className="bg-ivory p-6 sm:p-8" onSubmit={(e) => e.preventDefault()} noValidate>
          <div className="flex items-center justify-between gap-4">
            <h3 className="text-xl font-semibold tracking-tight">Your assumptions</h3>
            <button
              type="button"
              onClick={reset}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded text-sm text-muted hover:text-ink"
            >
              <RotateCcw aria-hidden className="h-3.5 w-3.5" /> Reset
            </button>
          </div>

          <fieldset className="mt-5">
            <legend className="text-sm text-muted">Recovery improvement scenario</legend>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {presets.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={values.improvement === p.improvement}
                  onClick={() => setFromSlider("improvement", p.improvement)}
                  className={clsx(
                    "min-h-[44px] rounded-md border px-2 text-sm font-medium transition-colors",
                    values.improvement === p.improvement
                      ? "border-forest bg-forest text-ivory"
                      : "border-ink/15 text-ink/75 hover:border-ink/40",
                  )}
                >
                  {p.label}
                  <span className="block font-mono text-[11px] font-normal">+{p.improvement}%</span>
                </button>
              ))}
            </div>
          </fieldset>

          <div className="mt-6 space-y-6">
            {fields.map((f) => {
              const { min, max, step } = roiLimits[f.key];
              const sliderMax = f.sliderMax ?? max;
              const sliderValue = Math.min(values[f.key], sliderMax);
              const fill = ((sliderValue - min) / (sliderMax - min)) * 100;
              const inputId = `${uid}-${f.key}`;
              const err = errors[f.key];
              return (
                <div key={f.key}>
                  <div className="flex items-end justify-between gap-4">
                    <label htmlFor={inputId} className="text-[15px] font-medium leading-snug">
                      {f.label}
                    </label>
                    <div className="relative w-36 shrink-0">
                      {f.unit === "$" && (
                        <span aria-hidden className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted">
                          $
                        </span>
                      )}
                      <input
                        id={inputId}
                        inputMode="decimal"
                        value={drafts[f.key]}
                        onChange={(e) => setFromText(f.key, e.target.value)}
                        aria-invalid={err ? true : undefined}
                        aria-describedby={`${inputId}-help${err ? ` ${inputId}-err` : ""}`}
                        className={clsx("field py-2 text-right font-mono text-sm", f.unit === "$" ? "pl-6" : "pr-7")}
                      />
                      {f.unit === "%" && (
                        <span aria-hidden className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted">
                          %
                        </span>
                      )}
                    </div>
                  </div>
                  <input
                    type="range"
                    className="range mt-2"
                    min={min}
                    max={sliderMax}
                    step={step}
                    value={sliderValue}
                    onChange={(e) => setFromSlider(f.key, Number(e.target.value))}
                    aria-label={`${f.label} slider`}
                    aria-valuetext={f.unit === "$" ? usd(sliderValue) : `${sliderValue}%`}
                    style={{ "--fill": `${fill}%` } as CSSProperties}
                  />
                  <p id={`${inputId}-help`} className="text-xs text-muted">
                    {f.help}
                  </p>
                  {err && (
                    <p id={`${inputId}-err`} role="alert" className="mt-1 text-xs font-medium text-red-800">
                      {err}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </form>

        {/* Results */}
        <div className="bg-ivory p-6 sm:p-8" aria-live="polite">
          <p className="label-mono flex items-center gap-2 text-muted">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-gold" />
            Hypothetical simulation · per month
          </p>
          <p className="mt-4 text-[15px] text-muted">Estimated incremental net value for the client</p>
          <p className={clsx("display mt-1 text-6xl tabular-nums sm:text-7xl", negative ? "text-red-900" : "text-forest")}>
            <AnimatedNumber value={r.incrementalNet} format={usd} testId="roi-incremental-net" />
          </p>
          {negative && (
            <p className="mt-3 text-sm leading-relaxed text-red-900">
              Under these assumptions the client&apos;s net recoveries would be lower than today. The
              improvement would not cover the difference in fees.
            </p>
          )}
          {hasErrors && (
            <p className="mt-3 text-sm text-muted">
              Showing results for the last valid inputs. Fix the highlighted fields to update.
            </p>
          )}

          <div className="mt-6 flex items-center justify-between gap-4">
            <h3 className="text-[13px] font-medium">Monthly gross recoveries, split</h3>
            <Legend
              items={[
                { label: "Client net", color: chart.primary },
                { label: "Servicing fees", color: chart.secondary },
              ]}
            />
          </div>
          <div className="mt-2 h-40" role="img" aria-label={`Stacked bars. Current: client net ${usd(r.currentNet)}, fees ${usd(r.currentFees)}. Projected: client net ${usd(r.projectedNet)}, fees ${usd(r.proposedFees)}.`}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} layout="vertical" margin={{ top: 4, right: 12, left: 0, bottom: 0 }} barCategoryGap={14}>
                <CartesianGrid stroke={chart.grid} horizontal={false} />
                <XAxis type="number" tick={axisTick} tickLine={false} axisLine={false} tickFormatter={(v) => usdCompact(v)} />
                <YAxis type="category" dataKey="name" tick={{ ...axisTick, fontSize: 12 }} tickLine={false} axisLine={false} width={66} />
                <Tooltip {...tooltipStyle} formatter={(v, n) => [usd(Number(v)), n]} />
                <Bar dataKey="net" name="Client net" stackId="a" fill={chart.primary} stroke={chart.surface} strokeWidth={2} maxBarSize={30} animationDuration={450} />
                <Bar dataKey="fees" name="Servicing fees" stackId="a" fill={chart.secondary} stroke={chart.surface} strokeWidth={2} radius={[0, 4, 4, 0]} maxBarSize={30} animationDuration={450} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <ChartTable
            caption="Monthly gross recoveries split into client net and servicing fees"
            head={["Scenario", "Client net", "Servicing fees"]}
            rows={chartData.map((d) => [d.name, usd(d.net), usd(d.fees)])}
          />

          <dl className="mt-6 divide-y divide-ink/10 border-y border-ink/10 text-[15px]">
            {rows.map(([label, value]) => (
              <div key={label} className="flex items-baseline justify-between gap-6 py-2.5">
                <dt className="text-ink/80">{label}</dt>
                <dd className="font-mono">
                  <AnimatedNumber value={value} format={usd} />
                </dd>
              </div>
            ))}
            <div className="flex items-baseline justify-between gap-6 py-2.5">
              <dt className="text-ink/80">
                Annualized service revenue (illustrative)
                <span className="block text-xs text-muted">
                  Monthly fees × 12. Performance-based and noncontractual — not recurring revenue.
                </span>
              </dt>
              <dd className="font-mono">
                <AnimatedNumber value={r.annualizedFees} format={usd} />
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted">
        These figures are assumptions-based illustrations. They are not guaranteed performance, a
        forecast, or verified Dueora results. Actual outcomes depend on the portfolio, the engagement
        model and many factors a calculator cannot capture.
      </p>
    </Section>
  );
}
