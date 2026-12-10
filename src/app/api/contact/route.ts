import { NextResponse } from "next/server";

// Skeleton: validation, honeypot, size limit, basic rate limit.
// Email delivery and Turnstile verification are added in Phase 3 once the providers are approved.
// NOTE: the in-memory limiter is per-instance only (serverless). Replace with a shared store later.
const hits = new Map<string, { count: number; reset: number }>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;

function limited(ip: string) {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || entry.reset < now) {
    hits.set(ip, { count: 1, reset: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_HITS;
}

const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip)) return NextResponse.json({ error: "Too many requests. Try again later." }, { status: 429 });

  const raw = await req.text();
  if (raw.length > 10_000) return NextResponse.json({ error: "Message too large." }, { status: 413 });

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (clean(body.website, 100)) return NextResponse.json({ ok: true }); // honeypot: silently drop bots

  const name = clean(body.name, 100);
  const email = clean(body.email, 200);
  const subject = clean(body.subject, 150);
  const message = clean(body.message, 4000);

  if (!name || !subject || message.length < 10 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Please check your name, email, subject, and message." }, { status: 422 });
  }

  // Delivery not configured yet: fail honestly instead of pretending the message was sent.
  return NextResponse.json({ error: "Contact form is not available yet." }, { status: 503 });
}
