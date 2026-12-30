export type RoiInputs = {
  /** Current monthly collections across the whole portfolio, in dollars. */
  monthlyCollections: number;
  /** Share of the portfolio assigned to Dueora, 0–100. */
  assignedShare: number;
  /** Assumed improvement in recoveries on assigned accounts, in percent. */
  improvement: number;
  /** Current collection or servicing fee, in percent of recoveries. */
  currentFee: number;
  /** Proposed Dueora servicing fee, in percent of recoveries. */
  proposedFee: number;
};

export type RoiResult = {
  baseline: number;
  projectedGross: number;
  incrementalGross: number;
  currentFees: number;
  currentNet: number;
  proposedFees: number;
  projectedNet: number;
  incrementalNet: number;
  annualizedFees: number;
};

export const roiDefaults: RoiInputs = {
  monthlyCollections: 1_000_000,
  assignedShare: 100,
  improvement: 15,
  currentFee: 20,
  proposedFee: 17.5,
};

export const roiLimits: Record<keyof RoiInputs, { min: number; max: number; step: number }> = {
  monthlyCollections: { min: 10_000, max: 50_000_000, step: 10_000 },
  assignedShare: { min: 0, max: 100, step: 1 },
  improvement: { min: -20, max: 50, step: 0.5 },
  currentFee: { min: 0, max: 50, step: 0.5 },
  proposedFee: { min: 0, max: 50, step: 0.5 },
};

export function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

/** Work in whole cents so the arithmetic stays exact for display. */
const cents = (n: number) => Math.round(n * 100) / 100;

export function computeRoi(i: RoiInputs): RoiResult {
  const baseline = cents(i.monthlyCollections * (i.assignedShare / 100));
  const projectedGross = cents(baseline * (1 + i.improvement / 100));
  const currentFees = cents(baseline * (i.currentFee / 100));
  const proposedFees = cents(projectedGross * (i.proposedFee / 100));
  const currentNet = cents(baseline - currentFees);
  const projectedNet = cents(projectedGross - proposedFees);
  return {
    baseline,
    projectedGross,
    incrementalGross: cents(projectedGross - baseline),
    currentFees,
    currentNet,
    proposedFees,
    projectedNet,
    incrementalNet: cents(projectedNet - currentNet),
    annualizedFees: cents(proposedFees * 12),
  };
}

export function usd(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

export function usdCompact(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(n);
}
