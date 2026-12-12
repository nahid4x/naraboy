"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";

type Turnstile = {
  render: (el: HTMLElement, o: Record<string, unknown>) => string;
  reset: (id?: string) => void;
  remove: (id?: string) => void;
};
declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
type Status = { kind: "idle" | "loading" | "success" | "error"; text?: string };

const field =
  "w-full rounded-lg border border-white/15 bg-bg/60 shadow-[inset_0_2px_8px_rgba(0,0,0,0.5)] px-4 py-3 text-text placeholder:text-muted/70 focus-visible:border-cyan";

export default function ContactForm() {
  const boxRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string>(undefined);
  const [token, setToken] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  useEffect(() => {
    if (!siteKey) return;
    const tryRender = () => {
      if (widgetId.current || !window.turnstile || !boxRef.current) return;
      widgetId.current = window.turnstile.render(boxRef.current, {
        sitekey: siteKey,
        theme: "dark",
        callback: (t: string) => setToken(t),
        "expired-callback": () => setToken(""),
      });
    };
    tryRender();
    const iv = setInterval(() => {
      tryRender();
      if (widgetId.current) clearInterval(iv);
    }, 300);
    return () => {
      clearInterval(iv);
      if (widgetId.current) window.turnstile?.remove(widgetId.current);
      widgetId.current = undefined;
    };
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status.kind === "loading") return;
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    if (siteKey && !token) {
      setStatus({ kind: "error", text: "Please complete the spam check." });
      return;
    }
    setStatus({ kind: "loading" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, token }),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(json.error ?? "Something went wrong.");
      form.reset();
      setToken("");
      window.turnstile?.reset(widgetId.current);
      setStatus({ kind: "success", text: "Message sent. I'll get back to you soon." });
    } catch (err) {
      window.turnstile?.reset(widgetId.current);
      setToken("");
      setStatus({ kind: "error", text: err instanceof Error ? err.message : "Something went wrong." });
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5" noValidate={false}>
      {siteKey && (
        <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="afterInteractive" />
      )}
      <div className="grid gap-5 md:grid-cols-2">
        <label className="grid gap-2 text-sm">
          Name
          <input name="name" required maxLength={100} autoComplete="name" className={field} />
        </label>
        <label className="grid gap-2 text-sm">
          Email
          <input name="email" type="email" required maxLength={200} autoComplete="email" className={field} />
        </label>
      </div>
      <label className="grid gap-2 text-sm">
        Subject
        <input name="subject" required maxLength={150} className={field} />
      </label>
      <label className="grid gap-2 text-sm">
        Message
        <textarea name="message" required minLength={10} maxLength={4000} rows={6} className={field} />
      </label>
      {/* Honeypot: real visitors never see or fill this. */}
      <input
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />
      {siteKey && <div ref={boxRef} />}
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status.kind === "loading"}
          className="rounded-full bg-cyan px-7 py-3.5 text-sm font-semibold text-bg transition hover:bg-ice disabled:opacity-60"
        >
          {status.kind === "loading" ? "Sending..." : "Send message"}
        </button>
        <p
          role="status"
          aria-live="polite"
          className={`text-sm ${status.kind === "error" ? "text-red-400" : "text-ice"}`}
        >
          {status.text}
        </p>
      </div>
    </form>
  );
}
