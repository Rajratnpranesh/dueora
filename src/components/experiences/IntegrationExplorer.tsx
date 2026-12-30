"use client";

import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";
import { ShieldCheck } from "lucide-react";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Section, SectionHeading } from "@/components/ui/primitives";
import { TabList } from "@/components/ui/Tabs";
import { alwaysOn, existingSystems, financialOutputs, groups, modes, modules, type ModeId } from "@/content/platform";
import { duration, ease, spring } from "@/lib/motion";

const byId = Object.fromEntries(modules.map((m) => [m.id, m]));
const groupIndex = Object.fromEntries(groups.map((g, i) => [g.id, i]));
const modeTabs = modes.map((m) => ({ id: m.id, label: m.label }));

type Line = { id: string; d: string };

/** The fixed ends of the architecture: what Dueora reads from, and what it writes back. */
function Rail({ label, note, items, arrow }: { label: string; note: string; items: readonly string[]; arrow: "up" | "down" }) {
  return (
    <div className={clsx("flex flex-wrap items-center gap-x-5 gap-y-2 px-5 py-4 sm:px-7", arrow === "down" ? "border-b border-ivory/15" : "border-t border-ivory/15")}>
      <p className="label-mono w-full text-ivory/65 lg:w-48">
        {label}
        <span className="mt-1 block normal-case tracking-normal text-ivory/60" style={{ fontFamily: "var(--font-sans)", fontSize: 12 }}>
          {note}
        </span>
      </p>
      <ul className="flex flex-1 flex-wrap gap-2">
        {items.map((i) => (
          <li key={i} className="rounded-md border border-ivory/20 px-3 py-1.5 text-[13px] text-ivory/80">
            {i}
          </li>
        ))}
      </ul>
      <span aria-hidden className="font-mono text-mint">{arrow === "down" ? "↓" : "↑"}</span>
    </div>
  );
}

export function IntegrationExplorer({ id = "architecture" }: { id?: string }) {
  const [mode, setMode] = useState<ModeId>("lender");
  const [selected, setSelected] = useState("policy");
  const [lines, setLines] = useState<Line[]>([]);
  const boardRef = useRef<HTMLDivElement>(null);
  const chipRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const active = byId[selected];
  const inMode = useCallback((mid: string) => byId[mid].modes.includes(mode), [mode]);

  /** Modules wired to the selection, in either direction, within this configuration. */
  const connected = useMemo(() => {
    const out = new Set<string>();
    active.links.forEach((l) => inMode(l) && out.add(l));
    modules.forEach((m) => m.links.includes(selected) && inMode(m.id) && out.add(m.id));
    return out;
  }, [active, selected, inMode]);

  const select = (mid: string) => {
    setSelected(mid);
    // On small screens the detail sits below a long list, so bring it into view.
    if (window.innerWidth < 1024) {
      window.requestAnimationFrame(() => document.getElementById("explorer-detail")?.scrollIntoView({ block: "center" }));
    }
  };

  const changeMode = (m: ModeId) => {
    setMode(m);
    setSelected(modes.find((x) => x.id === m)!.start);
  };

  const measure = useCallback(() => {
    const board = boardRef.current;
    const from = chipRefs.current[selected];
    if (!board || !from || window.innerWidth < 1024) return setLines([]);
    const origin = board.getBoundingClientRect();
    const a = from.getBoundingClientRect();
    const next: Line[] = [];
    connected.forEach((cid) => {
      const el = chipRefs.current[cid];
      if (!el) return;
      const b = el.getBoundingClientRect();
      const ay = a.top + a.height / 2 - origin.top;
      const by = b.top + b.height / 2 - origin.top;
      const dir = groupIndex[byId[cid].group] - groupIndex[active.group];
      let d: string;
      if (dir === 0) {
        // Same column: a short loop out of the left edge.
        const x = a.left - origin.left;
        d = `M${x},${ay} C${x - 22},${ay} ${x - 22},${by} ${b.left - origin.left},${by}`;
      } else {
        const x1 = (dir > 0 ? a.right : a.left) - origin.left;
        const x2 = (dir > 0 ? b.left : b.right) - origin.left;
        const mid = (x1 + x2) / 2;
        d = `M${x1},${ay} C${mid},${ay} ${mid},${by} ${x2},${by}`;
      }
      next.push({ id: `${selected}-${cid}`, d });
    });
    setLines(next);
  }, [selected, connected, active.group]);

  // Draw pathways once the chips have settled into place.
  useLayoutEffect(() => {
    setLines([]);
    const t = window.setTimeout(measure, 460);
    return () => window.clearTimeout(t);
  }, [measure, mode]);

  useEffect(() => {
    const board = boardRef.current;
    if (!board) return;
    const ro = new ResizeObserver(() => measure());
    ro.observe(board);
    return () => ro.disconnect();
  }, [measure]);

  return (
    <Section tone="forest" id={id} labelledBy={`${id}-title`}>
      <SectionHeading
        id={`${id}-title`}
        dark
        title="Intelligence that connects to what already works."
        lead="Dueora sits between the systems you already run and the outcomes you need. Pick an audience, then select any module to follow the flow."
      />

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
        <TabList label="Configuration" tabs={modeTabs} value={mode} onChange={changeMode} idBase="explorer" variant="pill" dark className="-ml-1" />
        <p className="label-mono flex items-center gap-2 text-ivory/60">
          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-gold" />
          Intended design · in development
        </p>
      </div>
      <p className="mt-4 max-w-2xl text-[15px] text-ivory/65" aria-live="polite">
        {modes.find((m) => m.id === mode)!.blurb}
      </p>

      <div
        role="tabpanel"
        id="explorer-panel"
        aria-labelledby={`explorer-tab-${mode}`}
        className="mt-8 rounded-xl border border-ivory/15 bg-forest-deep/70"
      >
        <Rail label="Your existing systems" note="Remain the authoritative source of accounts and balances" items={existingSystems} arrow="down" />
        <div ref={boardRef} className="relative grid gap-x-7 gap-y-8 p-5 sm:grid-cols-2 sm:p-7 lg:grid-cols-5">
          <svg aria-hidden className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block">
            <AnimatePresence>
              {lines.map((l) => (
                <motion.path
                  key={l.id}
                  d={l.d}
                  fill="none"
                  stroke="#B5E8C8"
                  strokeWidth="1.5"
                  pathLength={1}
                  strokeDasharray="1"
                  initial={{ strokeDashoffset: 1, opacity: 0 }}
                  animate={{ strokeDashoffset: 0, opacity: 0.85 }}
                  exit={{ opacity: 0, transition: { duration: 0.12 } }}
                  transition={{ duration: 0.5, ease: ease.out }}
                />
              ))}
            </AnimatePresence>
          </svg>

          {groups.map((g) => {
            const items = modules.filter((m) => m.group === g.id);
            const ordered = [...items.filter((m) => inMode(m.id)), ...items.filter((m) => !inMode(m.id))];
            return (
              <div key={g.id} className="relative">
                <h3 className="label-mono border-b border-ivory/15 pb-2.5 text-mint">{g.label}</h3>
                <ul className="mt-3 grid grid-cols-2 gap-2 lg:grid-cols-1">
                  {ordered.map((m) => {
                    const available = inMode(m.id);
                    const isSelected = m.id === selected;
                    const isConnected = connected.has(m.id);
                    return (
                      <motion.li key={m.id} layout="position" transition={spring.layout}>
                        <button
                          ref={(el) => {
                            chipRefs.current[m.id] = el;
                          }}
                          type="button"
                          disabled={!available}
                          aria-pressed={isSelected}
                          aria-controls="explorer-detail"
                          onClick={() => select(m.id)}
                          title={available ? undefined : "Not part of this configuration"}
                          className={clsx(
                            "flex min-h-[40px] w-full items-center justify-between gap-2 rounded-md border px-3 py-2 text-left text-[13.5px] leading-tight transition-[opacity,background-color,border-color,color] duration-300",
                            isSelected && "border-mint bg-mint text-forest",
                            !isSelected && isConnected && "border-mint/70 bg-[#17362f] text-ivory",
                            !isSelected && !isConnected && available && "border-ivory/20 bg-[#0c2321] text-ivory/55 hover:border-ivory/50 hover:text-ivory",
                            !available && "cursor-not-allowed border-dashed border-ivory/10 bg-[#0c2321] text-ivory/25",
                          )}
                        >
                          <span>{m.name}</span>
                          {m.future && available && (
                            <span className={clsx("label-mono shrink-0 !text-[8.5px]", isSelected ? "text-forest/70" : "text-ivory/60")}>Future</span>
                          )}
                          {!available && <span className="sr-only">(not part of this configuration)</span>}
                        </button>
                      </motion.li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>

        <Rail label="Financial outputs" note="Written back to your systems" items={financialOutputs} arrow="up" />

        {/* Always visible, in every configuration */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-mint/30 bg-mint/[0.06] px-5 py-3.5 sm:px-7">
          <p className="flex items-center gap-2 text-[13px] font-medium text-mint">
            <ShieldCheck aria-hidden className="h-4 w-4" />
            Compliance and security controls · on in every configuration
          </p>
          <ul className="flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-ivory/70">
            {alwaysOn.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>

        {/* Detail */}
        <div id="explorer-detail" aria-live="polite" className="border-t border-ivory/15 p-5 sm:p-7">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: duration.component * 0.6, ease: ease.out }}
              className="grid gap-6 lg:grid-cols-[1.15fr_1fr_1fr_1.15fr]"
            >
              <div>
                <p className="label-mono text-mint">Selected module</p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight">{active.name}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ivory/75">{active.desc}</p>
              </div>
              <div>
                <p className="label-mono text-ivory/65">Example input</p>
                <p className="mt-2 rounded-md border border-ivory/15 px-3 py-2.5 font-mono text-[13px] leading-snug text-ivory/90">{active.input}</p>
              </div>
              <div>
                <p className="label-mono text-ivory/65">Example output</p>
                <p className="mt-2 rounded-md border border-mint/40 px-3 py-2.5 font-mono text-[13px] leading-snug text-ivory/90">{active.output}</p>
              </div>
              <div>
                <p className="label-mono text-gold">Validation and human review</p>
                <p className="mt-2 text-[15px] leading-relaxed text-ivory/85">{active.review}</p>
                <p className="mt-3 text-[13px] leading-relaxed text-ivory/65">
                  Connected to:{" "}
                  {[...connected].map((c) => byId[c].name).join(", ") || "no other modules in this configuration"}.
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}
