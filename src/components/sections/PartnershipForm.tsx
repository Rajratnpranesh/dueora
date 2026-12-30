"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/primitives";
import {
  businessTypes,
  challenges,
  emptyInquiry,
  normalizeInquiry,
  validateInquiry,
  type InquiryErrors,
  type InquiryInput,
} from "@/lib/inquiry";

type State =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success" }
  | { kind: "error"; message: string };

/**
 * Where inquiries go. On a Node host this is the site's own API route. A static
 * host (GitHub Pages) has no server, so it needs an external form endpoint in
 * NEXT_PUBLIC_INQUIRY_ENDPOINT; without one the form says so instead of pretending.
 */
const ENDPOINT = process.env.NEXT_PUBLIC_INQUIRY_ENDPOINT || (process.env.NEXT_PUBLIC_STATIC_HOST ? "" : "/api/inquiry");

const order: (keyof InquiryInput)[] = [
  "name",
  "email",
  "company",
  "title",
  "businessType",
  "challenge",
  "size",
  "message",
  "consent",
];

export function PartnershipForm() {
  const uid = useId();
  const [values, setValues] = useState<InquiryInput>(emptyInquiry);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [state, setState] = useState<State>({ kind: "idle" });
  const [trap, setTrap] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const id = (k: string) => `${uid}-${k}`;
  const set = <K extends keyof InquiryInput>(k: K, v: InquiryInput[K]) => {
    setValues((s) => ({ ...s, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (state.kind === "submitting") return;
    const clean = normalizeInquiry(values);
    const found = validateInquiry(clean);
    setErrors(found);
    const firstBad = order.find((k) => found[k]);
    if (firstBad) {
      setState({ kind: "idle" });
      formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(id(firstBad))}`)?.focus();
      return;
    }

    setState({ kind: "submitting" });
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...clean, website: trap }),
      });
      const data = (await res.json().catch(() => null)) as
        | { recorded?: boolean; ok?: boolean; errors?: InquiryErrors; message?: string }
        | null;

      // Only confirm when the server says the inquiry was actually recorded.
      if (res.ok && (data?.recorded === true || data?.ok === true)) {
        setState({ kind: "success" });
        setValues(emptyInquiry);
        requestAnimationFrame(() => successRef.current?.focus());
        return;
      }
      if (res.status === 422 && data?.errors) {
        setErrors(data.errors);
        setState({ kind: "error", message: "Please check the highlighted fields and try again." });
        return;
      }
      setState({
        kind: "error",
        message:
          data?.message ??
          "We couldn't record your inquiry, so it has not been sent. Please try again in a few minutes.",
      });
    } catch {
      setState({
        kind: "error",
        message:
          "We couldn't reach the server, so your inquiry has not been sent. Check your connection and try again.",
      });
    }
  };

  if (!ENDPOINT) {
    return (
      <div className="rounded-lg bg-ivory p-6 text-ink sm:p-8" role="note">
        <h3 className="font-display text-2xl font-bold tracking-tight">The inquiry form isn&apos;t connected on this preview yet.</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-muted">
          This copy of the site is a static preview with no server behind it, so it can&apos;t receive
          messages. Nothing you type here would be sent, so the form is switched off rather than
          pretending to work.
        </p>
      </div>
    );
  }

  if (state.kind === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="rounded-lg border border-mint-deep/40 bg-mint/40 p-8 text-ink"
      >
        <CheckCircle2 aria-hidden className="h-7 w-7 text-mint-deep" />
        <h3 className="mt-4 text-2xl font-semibold tracking-tight">Thank you — your inquiry was received.</h3>
        <p className="mt-2 text-[15px] leading-relaxed text-ink/80">
          It has been recorded, and someone from the Dueora team will follow up at the email address you
          provided.
        </p>
        <Button variant="secondary" className="mt-6" onClick={() => setState({ kind: "idle" })}>
          Send another inquiry
        </Button>
      </div>
    );
  }

  const err = (k: keyof InquiryInput) =>
    errors[k] ? (
      <p id={`${id(k)}-err`} className="mt-1.5 text-sm font-medium text-red-800">
        {errors[k]}
      </p>
    ) : null;
  const aria = (k: keyof InquiryInput) => ({
    id: id(k),
    "aria-invalid": errors[k] ? (true as const) : undefined,
    "aria-describedby": errors[k] ? `${id(k)}-err` : undefined,
  });
  const labelClass = "mb-1.5 block text-sm font-medium";
  const submitting = state.kind === "submitting";

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="rounded-lg bg-ivory p-6 text-ink sm:p-8">
      <p className="text-sm text-muted">
        Fields are required unless marked optional. Please don&apos;t include consumer account details or
        other sensitive financial information.
      </p>

      {/* Honeypot: hidden from people, tempting to bots. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
        </label>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={id("name")} className={labelClass}>Name</label>
          <input {...aria("name")} className="field" autoComplete="name" required value={values.name} onChange={(e) => set("name", e.target.value)} />
          {err("name")}
        </div>
        <div>
          <label htmlFor={id("email")} className={labelClass}>Work email</label>
          <input {...aria("email")} type="email" className="field" autoComplete="email" required value={values.email} onChange={(e) => set("email", e.target.value)} />
          {err("email")}
        </div>
        <div>
          <label htmlFor={id("company")} className={labelClass}>Company</label>
          <input {...aria("company")} className="field" autoComplete="organization" required value={values.company} onChange={(e) => set("company", e.target.value)} />
          {err("company")}
        </div>
        <div>
          <label htmlFor={id("title")} className={labelClass}>Role</label>
          <input {...aria("title")} className="field" autoComplete="organization-title" required value={values.title} onChange={(e) => set("title", e.target.value)} />
          {err("title")}
        </div>
        <div>
          <label htmlFor={id("businessType")} className={labelClass}>Business type</label>
          <select {...aria("businessType")} className="field" required value={values.businessType} onChange={(e) => set("businessType", e.target.value)}>
            <option value="">Select…</option>
            {businessTypes.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
          {err("businessType")}
        </div>
        <div>
          <label htmlFor={id("challenge")} className={labelClass}>Primary challenge</label>
          <select {...aria("challenge")} className="field" required value={values.challenge} onChange={(e) => set("challenge", e.target.value)}>
            <option value="">Select…</option>
            {challenges.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          {err("challenge")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={id("size")} className={labelClass}>
            Estimated portfolio or receivables size <span className="font-normal text-muted">(optional)</span>
          </label>
          <input {...aria("size")} className="field" placeholder="For example: $5M–$10M" value={values.size} onChange={(e) => set("size", e.target.value)} />
          {err("size")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={id("message")} className={labelClass}>
            Message <span className="font-normal text-muted">(optional)</span>
          </label>
          <textarea {...aria("message")} rows={4} className="field resize-y" value={values.message} onChange={(e) => set("message", e.target.value)} />
          {err("message")}
        </div>
      </div>

      <div className="mt-5">
        <label className="flex items-start gap-3 text-[15px] leading-snug">
          <input
            {...aria("consent")}
            type="checkbox"
            required
            checked={values.consent}
            onChange={(e) => set("consent", e.target.checked)}
            className="mt-0.5 h-5 w-5 shrink-0 rounded border-ink/30 accent-forest"
          />
          <span>I agree that Dueora may contact me about this inquiry.</span>
        </label>
        {err("consent")}
      </div>

      <div className="mt-6" aria-live="assertive">
        {state.kind === "error" && (
          <p role="alert" className="rounded-md border border-red-800/30 bg-red-50 p-3.5 text-sm text-red-900">
            {state.message}
          </p>
        )}
      </div>

      <Button type="submit" className="mt-4 w-full sm:w-auto" disabled={submitting}>
        {submitting && <Loader2 aria-hidden className="h-4 w-4 animate-spin" />}
        {submitting ? "Sending…" : "Become a design partner"}
      </Button>
    </form>
  );
}
