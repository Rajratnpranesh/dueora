import Link from "next/link";
import clsx from "clsx";
import type { ComponentProps, ReactNode } from "react";

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={clsx("mx-auto w-full max-w-site px-5 sm:px-8", className)}>{children}</div>;
}

type Tone = "ivory" | "forest" | "dim";

export function Section({
  tone = "ivory",
  id,
  className,
  children,
  labelledBy,
}: {
  tone?: Tone;
  id?: string;
  className?: string;
  children: ReactNode;
  labelledBy?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={clsx(
        "py-20 sm:py-28",
        tone === "forest" && "on-forest bg-forest text-ivory",
        tone === "dim" && "bg-ivory-dim",
        className,
      )}
    >
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHeading({
  id,
  kicker,
  title,
  lead,
  dark,
  className,
  as: As = "h2",
}: {
  id?: string;
  kicker?: string;
  title: ReactNode;
  lead?: ReactNode;
  dark?: boolean;
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div className={clsx("max-w-5xl", className)}>
      {kicker && (
        <p className={clsx("label-mono mb-5", dark ? "text-mint" : "text-mint-deep")}>{kicker}</p>
      )}
      <As
        id={id}
        className={clsx(
          "display",
          As === "h1" ? "t-hero" : "t-section",
        )}
      >
        {title}
      </As>
      {lead && (
        <p
          className={clsx(
            "mt-7 max-w-2xl text-lg leading-relaxed sm:text-[1.3rem]",
            dark ? "text-ivory/70" : "text-muted",
          )}
        >
          {lead}
        </p>
      )}
    </div>
  );
}

type Variant = "primary" | "secondary" | "ghost";

function buttonClass(variant: Variant, dark?: boolean, className?: string) {
  return clsx(
    "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full text-[15px] font-semibold transition-colors duration-150",
    variant !== "ghost" && "px-6",
    variant === "primary" &&
      (dark
        ? "bg-mint text-forest hover:bg-ivory"
        : "bg-forest text-ivory hover:bg-forest-soft"),
    variant === "secondary" &&
      (dark
        ? "border border-ivory/30 text-ivory hover:border-ivory hover:bg-ivory/5"
        : "border border-ink/25 text-ink hover:border-ink hover:bg-ink/[0.03]"),
    variant === "ghost" &&
      (dark
        ? "text-mint underline-offset-4 hover:underline"
        : "text-forest underline-offset-4 hover:underline"),
    className,
  );
}

export function ButtonLink({
  href,
  variant = "primary",
  dark,
  className,
  children,
  ...rest
}: {
  href: string;
  variant?: Variant;
  dark?: boolean;
  className?: string;
  children: ReactNode;
} & Omit<ComponentProps<typeof Link>, "href" | "className">) {
  return (
    <Link href={href} className={buttonClass(variant, dark, className)} {...rest}>
      {children}
    </Link>
  );
}

export function Button({
  variant = "primary",
  dark,
  className,
  children,
  ...rest
}: { variant?: Variant; dark?: boolean } & ComponentProps<"button">) {
  return (
    <button className={clsx(buttonClass(variant, dark, className), "disabled:opacity-60")} {...rest}>
      {children}
    </button>
  );
}

/**
 * Status labels are functional, not decorative: they tell the visitor whether
 * something is in pilot scope, planned, or simply an illustration.
 */
export type Status = "pilot" | "planned" | "illustrative" | "future";

const statusCopy: Record<Status, string> = {
  pilot: "Initial pilot scope",
  planned: "Planned",
  illustrative: "Illustrative demo data",
  future: "Future · subject to licensing and partnerships",
};

export function StatusTag({
  status,
  dark,
  children,
  className,
}: {
  status: Status;
  dark?: boolean;
  children?: ReactNode;
  className?: string;
}) {
  const dot =
    status === "pilot"
      ? dark
        ? "bg-mint"
        : "bg-mint-deep"
      : status === "illustrative"
        ? "bg-gold"
        : dark
          ? "border border-ivory/60"
          : "border border-ink/50";
  return (
    <span
      className={clsx(
        "label-mono inline-flex items-center gap-2",
        dark ? "text-ivory/70" : "text-muted",
        className,
      )}
    >
      <span aria-hidden className={clsx("h-1.5 w-1.5 rounded-full", dot)} />
      {children ?? statusCopy[status]}
    </span>
  );
}

/** Check-style list used for capabilities. */
export function Bullets({
  items,
  dark,
  columns = 1,
  className,
}: {
  items: readonly string[];
  dark?: boolean;
  columns?: 1 | 2;
  className?: string;
}) {
  return (
    <ul
      className={clsx(
        "grid gap-x-8 gap-y-2.5 text-[15px] leading-snug",
        columns === 2 && "sm:grid-cols-2",
        className,
      )}
    >
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span
            aria-hidden
            className={clsx("mt-[0.55em] h-px w-3 shrink-0", dark ? "bg-mint" : "bg-mint-deep")}
          />
          <span className={dark ? "text-ivory/85" : "text-ink/85"}>{item}</span>
        </li>
      ))}
    </ul>
  );
}
