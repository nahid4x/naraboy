import { NextResponse } from "next/server";

// Per-instance in-memory limiter (serverless). Good enough for a portfolio; swap for a shared store if abused.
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

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const oneLine = (v: string) => v.replace(/[\r\n]+/g, " ");
const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(req: Request) {
  // Same-origin only: browsers always send Origin on a cross-site or fetch POST.
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  try {
    if (!origin || !host || new URL(origin).host !== host) return fail("Forbidden.", 403);
  } catch {
    return fail("Forbidden.", 403);
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip)) return fail("Too many requests. Please try again later.", 429);

  const raw = await req.text();
  if (raw.length > 10_000) return fail("Message too large.", 413);

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
  } catch {
    return fail("Invalid request.", 400);
  }

  if (clean(body.website, 100)) return NextResponse.json({ ok: true }); // honeypot: silently drop bots

  const name = clean(body.name, 100);
  const email = clean(body.email, 200);
  const subject = clean(body.subject, 150);
  const message = clean(body.message, 4000);
  if (!name || !subject || message.length < 10 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return fail("Please check your name, email, subject, and message.", 422);
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) return fail("Contact form is not available right now.", 503);

  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (secret) {
    const token = clean(body.token, 4096);
    if (!token) return fail("Please complete the spam check.", 422);
    const check = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({ secret, response: token, remoteip: ip }),
    })
      .then((r) => r.json() as Promise<{ success?: boolean }>)
      .catch(() => ({ success: false }));
    if (!check.success) return fail("Spam check failed. Please try again.", 422);
  } else if (process.env.NODE_ENV === "production") {
    return fail("Contact form is not available right now.", 503); // never run unprotected in production
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: [to],
      reply_to: email,
      subject: `[Portfolio] ${oneLine(subject)}`,
      text: `From: ${oneLine(name)} <${email}>\n\n${message}`,
    }),
  }).catch(() => null);

  if (!res || !res.ok) {
    console.error("Contact email failed", res?.status ?? "network");
    return fail("Could not send your message. Please email me directly.", 502);
  }
  return NextResponse.json({ ok: true });
}
