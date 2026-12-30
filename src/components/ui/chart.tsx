import type { ReactNode } from "react";

/**
 * Chart palette. Validated for the ivory surface (#F6F5EE): lightness band,
 * chroma floor and colour-vision separation (protan ΔE ≈ 18). The gold sits
 * below 3:1 against the surface, so every two-series chart also ships a legend
 * and a table view.
 */
export const chart = {
  primary: "#0B7A4F",
  secondary: "#D4A13A",
  grid: "rgba(23,37,34,0.08)",
  axis: "#52635B",
  surface: "#F6F5EE",
} as const;

export const axisTick = { fill: chart.axis, fontSize: 11 } as const;

export const tooltipStyle = {
  contentStyle: {
    background: "#102B29",
    border: "none",
    borderRadius: 6,
    color: "#F6F5EE",
    fontSize: 12,
    padding: "8px 10px",
  },
  itemStyle: { color: "#F6F5EE", padding: 0 },
  labelStyle: { color: "rgba(246,245,238,0.65)", marginBottom: 2 },
  cursor: { fill: "rgba(23,37,34,0.05)" },
} as const;

export function Legend({ items }: { items: { label: string; color: string }[] }) {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
      {items.map((i) => (
        <li key={i.label} className="flex items-center gap-1.5">
          <span aria-hidden className="h-2 w-2 rounded-sm" style={{ background: i.color }} />
          {i.label}
        </li>
      ))}
    </ul>
  );
}

/** Table view of a chart's data, for anyone who prefers or needs the numbers. */
export function ChartTable({
  caption,
  head,
  rows,
}: {
  caption: string;
  head: string[];
  rows: (string | number)[][];
}) {
  return (
    <details className="mt-2 text-xs text-muted">
      <summary className="inline-block cursor-pointer rounded underline-offset-4 hover:underline">
        View as table
      </summary>
      <div className="mt-2 overflow-x-auto">
        <table className="w-full min-w-[240px] border-collapse text-left">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr>
              {head.map((h) => (
                <th key={h} scope="col" className="border-b border-ink/15 py-1 pr-3 font-medium text-ink">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                {r.map((c, j) => (
                  <td key={j} className="border-b border-ink/5 py-1 pr-3 font-mono">
                    {c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}

/** Ivory "window" that frames a product preview. */
export function PreviewFrame({
  title,
  children,
  className,
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-lg border border-ink/10 bg-ivory text-ink shadow-[0_30px_70px_-40px_rgba(0,0,0,0.6)] ${className ?? ""}`}
    >
      <div className="flex items-center justify-between gap-3 border-b border-ink/10 px-4 py-2.5">
        <p className="truncate text-[13px] font-medium">{title}</p>
        <p className="label-mono flex shrink-0 items-center gap-1.5 text-muted">
          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-gold" />
          <span className="hidden sm:inline">Illustrative </span>demo data
        </p>
      </div>
      {children}
    </div>
  );
}
