import clsx from "clsx";

type Tone = "light" | "dark" | "mono";

/**
 * The symbol: two complementary arcs turning around a shared centre.
 * One for businesses, one for people; together, a path that closes.
 * It is cut from the same curve as the signature ribbon.
 */
export function DueoraSymbol({ tone = "light", className }: { tone?: Tone; className?: string }) {
  const a = tone === "light" ? "#102B29" : tone === "dark" ? "#F6F5EE" : "currentColor";
  const b = tone === "mono" ? "currentColor" : "#B5E8C8";
  const bStroke = tone === "light" ? "#7CCB9E" : b;
  return (
    <svg viewBox="0 0 32 32" aria-hidden focusable="false" className={clsx("h-7 w-7", className)} fill="none">
      <path d="M5.2 19.6A11.2 11.2 0 0 1 20.9 5.5" stroke={a} strokeWidth="5.2" strokeLinecap="round" />
      <path d="M26.8 12.4A11.2 11.2 0 0 1 11.1 26.5" stroke={bStroke} strokeWidth="5.2" strokeLinecap="round" opacity={tone === "mono" ? 0.5 : 1} />
    </svg>
  );
}

export function DueoraWordmark({ tone = "light", className, size = "md" }: { tone?: Tone; className?: string; size?: "md" | "lg" }) {
  return (
    <span className={clsx("inline-flex items-center", size === "lg" ? "gap-3.5" : "gap-2.5", className)}>
      <DueoraSymbol tone={tone} className={size === "lg" ? "h-10 w-10" : "h-7 w-7"} />
      <span
        className={clsx(
          "display lowercase !leading-none",
          size === "lg" ? "text-[2.1rem]" : "text-[1.55rem]",
          tone === "light" && "text-forest",
          tone === "dark" && "text-ivory",
        )}
      >
        dueora
      </span>
    </span>
  );
}
