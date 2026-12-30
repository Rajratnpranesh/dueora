"use client";

import { SignatureRibbon } from "./SignatureRibbon";
import { DueoraSymbol } from "@/components/site/DueoraWordmark";
import type { RibbonShape } from "@/lib/ribbon";

/** The ribbon returns, crosses the page and comes to rest at the symbol. */
const closing: RibbonShape = {
  points: [
    [-14, 0.3, -0.1],
    [-9.5, -0.42, 0.0],
    [-6.4, 0.42, 0.1],
    [-4.2, -0.36, 0.0],
    [-2.3, 0.34, 0.12],
    [-0.9, -0.2, 0.04],
    [-0.08, 0.02, 0.0],
  ],
  halfWidth: 0.34,
  up: [0.05, 0.8, 0.6],
  bank: 0.1,
  cup: 0.02,
};

export function ClosingRibbon() {
  return (
    <SignatureRibbon
      shape={closing}
      enter={2.4}
      shadow="rgba(0,0,0,0.35)"
      frame={(w) => ({ x: w < 760 ? 0.8 : 0.72, y: 0.5, scale: 0.8 })}
      anchors={[
        {
          t: 1,
          dx: -8,
          dy: -34,
          node: (
            <span className="flex h-[68px] w-[68px] items-center justify-center rounded-full bg-forest-deep ring-1 ring-mint/50">
              <DueoraSymbol tone="dark" className="h-9 w-9" />
            </span>
          ),
        },
      ]}
      className="pointer-events-none relative h-[190px] w-full sm:h-[260px]"
    />
  );
}
