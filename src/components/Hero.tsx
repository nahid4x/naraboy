import { site } from "@/lib/site";
import HeroFallback from "./HeroFallback";

const rise = (ms: number) => ({ animationDelay: `${ms}ms` });

export default function Hero() {
  return (
    <section id="home" className="relative min-h-svh overflow-hidden">
      <div className="tier-css-only">
        <HeroFallback />
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent md:bg-gradient-to-r md:from-bg/80 md:via-bg/30"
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
            className="rounded-full bg-cyan px-7 py-3.5 text-sm font-semibold text-bg transition hover:-translate-y-0.5 hover:bg-ice"
          >
            Get in Touch
          </a>
          <a
            href="#projects"
            className="rounded-full border border-white/20 px-7 py-3.5 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-cyan hover:text-cyan"
          >
            Explore My Work
          </a>
        </div>
      </div>
      <div
        aria-hidden
        className="absolute bottom-6 left-6 z-10 flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-muted md:left-16"
      >
        Scroll
        <span className="h-px w-12 bg-white/30" />
      </div>
    </section>
  );
}
