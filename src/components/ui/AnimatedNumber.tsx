"use client";

import { useMotionValueEvent, useReducedMotion, useSpring } from "framer-motion";
import { useEffect, useRef } from "react";
import { spring } from "@/lib/motion";

/**
 * Interpolates smoothly to a new value without re-rendering React on every
 * frame. Assistive technology and tests read the exact value, not the tween.
 */
export function AnimatedNumber({
  value,
  format,
  className,
  testId,
}: {
  value: number;
  format: (n: number) => string;
  className?: string;
  testId?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const initial = useRef(format(value));
  const reduced = useReducedMotion();
  const mv = useSpring(value, spring.number);

  useEffect(() => {
    if (reduced) mv.jump(value);
    else mv.set(value);
  }, [value, reduced, mv]);

  useMotionValueEvent(mv, "change", (v) => {
    if (ref.current) ref.current.textContent = format(v);
  });
  // Land on the exact figure, never a tween's rounding of it.
  useMotionValueEvent(mv, "animationComplete", () => {
    if (ref.current) ref.current.textContent = format(value);
  });

  return (
    <span className={className} data-testid={testId} data-value={format(value)}>
      <span ref={ref} aria-hidden suppressHydrationWarning>
        {initial.current}
      </span>
      <span className="sr-only">{format(value)}</span>
    </span>
  );
}
