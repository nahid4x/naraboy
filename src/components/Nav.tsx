"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";

const links = [
  { href: "#about", label: "About", id: "about" },
  { href: "#skills", label: "Skills", id: "skills" },
  { href: "#projects", label: "Projects", id: "projects" },
  { href: "#esports", label: "Esports", id: "esports" },
  { href: "#services", label: "Services", id: "services" },
  { href: "#contact", label: "Contact", id: "contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ["home", ...links.map((l) => l.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
        <div className="glass flex w-full max-w-5xl items-center justify-between rounded-full px-5 py-2 md:w-auto md:gap-10">
          <Link href="/" aria-label="NAHID, home" onClick={() => setOpen(false)} className="text-lg font-semibold tracking-[0.2em]">
            NAHID
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 text-sm md:flex">
            {links.map((l) => (
              <a
                key={l.id}
                href={l.href}
                aria-current={active === l.id ? "true" : undefined}
                className={`rounded-full px-3 py-2 transition-all hover:-translate-y-0.5 hover:text-text ${active === l.id ? "bg-white/10 text-cyan" : "text-muted"}`}
              >
                {l.label}
              </a>
            ))}
            <a href={site.github} target="_blank" rel="noopener noreferrer" className="rounded-full px-3 py-2 text-muted transition-all hover:-translate-y-0.5 hover:text-text">
              GitHub
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-11 w-11 items-center justify-center md:hidden"
          >
            <span className="relative block h-3.5 w-6">
              <span className={`absolute left-0 h-px w-6 bg-text transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 top-3.5 h-px w-6 bg-text transition-all ${open ? "top-1.5 -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </header>

      {/* Sibling of the header on purpose: a filtered ancestor would trap this fixed overlay. */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-0 z-40 flex flex-col justify-center gap-2 overflow-y-auto bg-bg px-6 pb-8 pt-24 md:hidden"
      >
        {links.map((l) => (
          <a key={l.id} href={l.href} onClick={() => setOpen(false)} className="py-3 text-3xl font-semibold">
            {l.label}
          </a>
        ))}
        <a href={site.github} target="_blank" rel="noopener noreferrer" className="py-3 text-3xl font-semibold text-muted">
          GitHub
        </a>
      </div>
    </>
  );
}
