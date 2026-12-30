import { NextResponse } from "next/server";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { normalizeInquiry, validateInquiry } from "@/lib/inquiry";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 16 * 1024;

// Small in-memory limiter. Good enough for a single instance; put a real
// rate limiter in front of this route before taking production traffic.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function limited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return false;
}

type Stored = ReturnType<typeof normalizeInquiry> & { id: string; receivedAt: string };

/** Returns true only when the inquiry has verifiably been handed off or written. */
async function record(entry: Stored): Promise<boolean> {
  const webhook = process.env.INQUIRY_WEBHOOK_URL;
  if (webhook) {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(entry),
      signal: AbortSignal.timeout(8000),
    });
    return res.ok;
  }
  const dir = path.resolve(process.env.INQUIRY_DIR || "./data");
  await mkdir(dir, { recursive: true });
  await appendFile(path.join(dir, "inquiries.jsonl"), JSON.stringify(entry) + "\n", { mode: 0o600 });
  return true;
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip)) {
    return NextResponse.json(
      { recorded: false, message: "Too many submissions. Please wait a few minutes and try again." },
      { status: 429 },
    );
  }

  const text = await request.text();
  if (text.length > MAX_BODY_BYTES) {
    return NextResponse.json({ recorded: false, message: "That submission is too large." }, { status: 413 });
  }

  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    return NextResponse.json({ recorded: false, message: "The request could not be read." }, { status: 400 });
  }

  // Honeypot. Report it as not recorded so nothing is ever falsely confirmed.
  if (raw && typeof raw === "object" && typeof (raw as { website?: unknown }).website === "string") {
    if ((raw as { website: string }).website.trim() !== "") {
      return NextResponse.json({ recorded: false, message: "The request could not be accepted." }, { status: 400 });
    }
  }

  const input = normalizeInquiry(raw);
  const errors = validateInquiry(input);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ recorded: false, errors }, { status: 422 });
  }

  const entry: Stored = { id: randomUUID(), receivedAt: new Date().toISOString(), ...input };

  try {
    const ok = await record(entry);
    if (!ok) throw new Error("delivery rejected");
    return NextResponse.json({ recorded: true, id: entry.id });
  } catch (err) {
    // Log the failure without the visitor's details.
    console.error("[inquiry] could not record submission:", err instanceof Error ? err.message : "unknown error");
    return NextResponse.json(
      {
        recorded: false,
        message:
          "We couldn't record your inquiry, so it has not been sent. Please try again in a few minutes.",
      },
      { status: 503 },
    );
  }
}
