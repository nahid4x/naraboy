"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import HeroFallback from "./HeroFallback";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

type Tier = "full" | "lite" | "css";

function detectTier(): Tier {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "css";
  if (window.matchMedia("(max-width: 767px), (pointer: coarse)").matches) return "css";
  try {
    const c = document.createElement("canvas");
    if (!(c.getContext("webgl2") || c.getContext("webgl"))) return "css";
  } catch {
    return "css";
  }
  const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
  const cores = navigator.hardwareConcurrency ?? 4;
  return (mem !== undefined && mem < 4) || cores <= 4 ? "lite" : "full";
}

const rise = (ms: number) => ({ animationDelay: `${ms}ms` });

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [tier, setTier] = useState<Tier>("css"); // server and first paint use the CSS visual
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTier(detectTier());
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="home" ref={ref} className="relative min-h-svh overflow-hidden bg-bg">
      {tier === "css" ? (
        <HeroFallback />
      ) : (
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <HeroScene lite={tier === "lite"} active={visible} onLost={() => setTier("css")} />
        </div>
      )}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent md:bg-gradient-to-r md:from-bg md:via-bg/60"
      />

      <div className="relative z-10 flex min-h-svh flex-col justify-center px-6 pb-16 pt-24 md:px-16">
        <p className="rise text-xs uppercase tracking-[0.3em] text-cyan" style={rise(100)}>
          Cybersecurity · Software
        </p>
        <h1 className="rise mt-4 text-6xl font-semibold tracking-tight md:text-9xl" style={rise(200)}>
          {site.name}
        </h1>
        <p className="rise mt-4 text-xl text-ice md:text-3xl" style={rise(350)}>
          {site.title}
        </p>
        <p className="rise mt-6 max-w-xl text-base text-muted md:text-lg" style={rise(500)}>
          {site.description}
        </p>
        <div className="rise mt-10 flex flex-wrap gap-4" style={rise(650)}>
          <a
            href="#contact"
            className="rounded-full bg-cyan px-7 py-3.5 text-sm font-semibold text-bg transition hover:bg-ice"
          >
            Get in Touch
          </a>
          <a
            href="#projects"
            className="rounded-full border border-white/20 px-7 py-3.5 text-sm font-semibold transition hover:border-cyan hover:text-cyan"
          >
            Explore My Work
          </a>
        </div>
      </div>
    </section>
  );
}
