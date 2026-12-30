"use client";

import clsx from "clsx";
import { useRef, type KeyboardEvent, type ReactNode } from "react";

export type TabItem<T extends string> = { id: T; label: ReactNode; hint?: string };

/**
 * Accessible tablist with roving focus (arrow keys, Home, End).
 * Pair with <TabPanel idBase=... activeId=...>.
 */
export function TabList<T extends string>({
  label,
  tabs,
  value,
  onChange,
  idBase,
  dark,
  variant = "underline",
  className,
}: {
  label: string;
  tabs: readonly TabItem<T>[];
  value: T;
  onChange: (id: T) => void;
  idBase: string;
  dark?: boolean;
  variant?: "underline" | "pill";
  className?: string;
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: KeyboardEvent, index: number) => {
    let next = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (index + 1) % tabs.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp")
      next = (index - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = tabs.length - 1;
    if (next < 0) return;
    e.preventDefault();
    onChange(tabs[next].id);
    refs.current[next]?.focus();
  };

  return (
    <div
      role="tablist"
      aria-label={label}
      className={clsx(
        "no-scrollbar relative flex overflow-x-auto",
        variant === "underline"
          ? clsx("gap-7 border-b", dark ? "border-ivory/15" : "border-ink/10")
          : "gap-2 p-1",
        className,
      )}
    >
      {tabs.map((t, i) => {
        const selected = t.id === value;
        return (
          <button
            key={t.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            role="tab"
            type="button"
            id={`${idBase}-tab-${t.id}`}
            aria-selected={selected}
            aria-controls={`${idBase}-panel`}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(t.id)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={clsx(
              "shrink-0 whitespace-nowrap text-left transition-colors",
              variant === "underline" &&
                clsx(
                  "-mb-px border-b-2 pb-4 pt-1 text-[15px] font-medium",
                  selected
                    ? dark
                      ? "border-mint text-ivory"
                      : "border-forest text-forest"
                    : dark
                      ? "border-transparent text-ivory/55 hover:text-ivory"
                      : "border-transparent text-muted hover:text-ink",
                ),
              variant === "pill" &&
                clsx(
                  "min-h-[40px] rounded-md border px-4 text-sm font-medium",
                  selected
                    ? dark
                      ? "border-mint bg-mint text-forest"
                      : "border-forest bg-forest text-ivory"
                    : dark
                      ? "border-ivory/20 text-ivory/75 hover:border-ivory/50 hover:text-ivory"
                      : "border-ink/15 text-ink/75 hover:border-ink/40 hover:text-ink",
                ),
            )}
          >
            {t.hint && (
              <span
                className={clsx(
                  "label-mono mb-1 block",
                  dark ? "text-ivory/60" : "text-muted",
                  selected && (dark ? "!text-mint" : "!text-mint-deep"),
                )}
              >
                {t.hint}
              </span>
            )}
            {t.label}
          </button>
        );
      })}
    </div>
  );
}

export function TabPanel({
  idBase,
  activeId,
  className,
  children,
}: {
  idBase: string;
  activeId: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      role="tabpanel"
      id={`${idBase}-panel`}
      aria-labelledby={`${idBase}-tab-${activeId}`}
      tabIndex={0}
      className={className}
    >
      {children}
    </div>
  );
}
