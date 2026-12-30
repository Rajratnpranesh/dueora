import clsx from "clsx";
import { Check } from "lucide-react";

/** A small, restrained account event. Values are always synthetic. */
export function FinancialEvent({
  label,
  value,
  state = "idle",
  dark,
  className,
}: {
  label: string;
  value: string;
  state?: "idle" | "active" | "done";
  dark?: boolean;
  className?: string;
}) {
  return (
    <div
      className={clsx(
        "flex items-center gap-3 whitespace-nowrap rounded-lg border px-3.5 py-2.5 shadow-[0_14px_30px_-18px_rgba(16,43,41,0.45)] transition-colors duration-300",
        dark ? "bg-forest-deep text-ivory" : "bg-ivory text-ink",
        state === "idle" && (dark ? "border-ivory/15" : "border-ink/10"),
        state === "active" && (dark ? "border-mint" : "border-forest"),
        state === "done" && "border-mint-deep",
        className,
      )}
    >
      <span
        aria-hidden
        className={clsx(
          "flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition-colors duration-300",
          state === "done" ? "bg-mint text-forest" : state === "active" ? "bg-forest text-ivory" : dark ? "bg-ivory/15" : "bg-ink/10",
        )}
      >
        {state === "done" ? <Check className="h-3 w-3" strokeWidth={3} /> : <span className={clsx("h-1.5 w-1.5 rounded-full", state === "active" ? "bg-gold" : dark ? "bg-ivory/50" : "bg-ink/40")} />}
      </span>
      <span>
        <span className={clsx("label-mono block !text-[10px]", dark ? "text-ivory/65" : "text-muted")}>{label}</span>
        <span className="block text-[14px] font-semibold leading-tight tabular-nums">{value}</span>
      </span>
    </div>
  );
}
