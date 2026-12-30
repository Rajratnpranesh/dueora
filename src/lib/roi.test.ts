import { test } from "node:test";
import assert from "node:assert/strict";
import { computeRoi, roiDefaults, roiLimits, type RoiInputs } from "./roi";

const near = (a: number, b: number, tol = 0.011) => assert.ok(Math.abs(a - b) <= tol, `${a} !≈ ${b}`);

test("default scenario matches the published worked example", () => {
  const r = computeRoi(roiDefaults);
  assert.equal(r.baseline, 1_000_000);
  assert.equal(r.projectedGross, 1_150_000);
  assert.equal(r.incrementalGross, 150_000);
  assert.equal(r.currentFees, 200_000);
  assert.equal(r.currentNet, 800_000);
  assert.equal(r.proposedFees, 201_250);
  assert.equal(r.projectedNet, 948_750);
  assert.equal(r.incrementalNet, 148_750);
  assert.equal(r.annualizedFees, 2_415_000);
});

test("nothing assigned means nothing changes", () => {
  const r = computeRoi({ ...roiDefaults, assignedShare: 0 });
  for (const v of Object.values(r)) assert.equal(v, 0);
});

test("no improvement and equal fees is break-even", () => {
  const r = computeRoi({ ...roiDefaults, improvement: 0, proposedFee: 20 });
  assert.equal(r.incrementalNet, 0);
  assert.equal(r.incrementalGross, 0);
});

test("a higher fee with no improvement leaves the client worse off", () => {
  const r = computeRoi({ ...roiDefaults, improvement: 0, proposedFee: 25 });
  assert.equal(r.incrementalNet, -50_000);
});

test("accounting identities hold across the whole input range", () => {
  const grid = (k: keyof RoiInputs, n: number) => {
    const { min, max } = roiLimits[k];
    return Array.from({ length: n }, (_, i) => min + ((max - min) * i) / (n - 1));
  };
  let cases = 0;
  for (const monthlyCollections of grid("monthlyCollections", 5))
    for (const assignedShare of grid("assignedShare", 5))
      for (const improvement of grid("improvement", 8))
        for (const currentFee of grid("currentFee", 6))
          for (const proposedFee of grid("proposedFee", 6)) {
            const i = { monthlyCollections, assignedShare, improvement, currentFee, proposedFee };
            const r = computeRoi(i);
            for (const v of Object.values(r)) assert.ok(Number.isFinite(v));
            near(r.baseline, (monthlyCollections * assignedShare) / 100);
            near(r.projectedGross, r.baseline * (1 + improvement / 100));
            near(r.currentNet + r.currentFees, r.baseline, 0.021);
            near(r.projectedNet + r.proposedFees, r.projectedGross, 0.021);
            near(r.incrementalGross, r.projectedGross - r.baseline, 0.021);
            near(r.incrementalNet, r.projectedNet - r.currentNet, 0.021);
            near(r.annualizedFees, r.proposedFees * 12, 0.021);
            assert.ok(r.baseline >= 0 && r.projectedGross >= 0 && r.proposedFees >= 0);
            cases++;
          }
  assert.equal(cases, 5 * 5 * 8 * 6 * 6);
});
