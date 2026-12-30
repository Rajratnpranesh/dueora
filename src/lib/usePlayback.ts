"use client";

import { useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

/**
 * Drives a looping simulation. The tick only advances while the element is on
 * screen, the tab is visible, and the visitor has not paused it or asked for
 * reduced motion.
 */
export function usePlayback(stepMs: number, { autoStart = true }: { autoStart?: boolean } = {}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-10% 0px" });
  const reduced = useReducedMotion();
  const [tick, setTick] = useState(0);
  const [wanted, setWanted] = useState(autoStart);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const onVis = () => setVisible(document.visibilityState === "visible");
    onVis();
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const playing = wanted && inView && visible && !reduced;

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => setTick((t) => t + 1), stepMs);
    return () => window.clearInterval(id);
  }, [playing, stepMs]);

  return { ref, tick, setTick, playing, wanted, setWanted, reduced: !!reduced };
}
