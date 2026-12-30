/**
 * Central motion settings. Every animated component reads from here so the
 * site moves with one voice.
 */
export const ease = {
  out: [0.2, 0.7, 0.2, 1] as [number, number, number, number],
  inOut: [0.65, 0, 0.35, 1] as [number, number, number, number],
};

/** Durations in seconds. */
export const duration = {
  feedback: 0.16, // buttons, toggles
  hover: 0.22,
  component: 0.38, // panels, tab content
  scene: 0.75, // product scene changes
};

export const spring = {
  /** Scroll smoothing: quick to follow, no overshoot. */
  scroll: { stiffness: 120, damping: 28, mass: 0.4 },
  /** Layout changes: settles without bouncing. */
  layout: { type: "spring", stiffness: 320, damping: 34 } as const,
  /** Number counters. */
  number: { stiffness: 260, damping: 32, mass: 0.5, restDelta: 0.4, restSpeed: 2 },
};

export const fadeUp = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0 },
  transition: { duration: duration.component, ease: ease.out },
};
